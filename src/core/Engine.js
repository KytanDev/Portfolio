import * as THREE from 'three';

import { EffectComposer, RenderPass, UnrealBloomPass, OutputPass, ShaderPass } from 'three/examples/jsm/Addons.js';
import { GravitationalLensing } from '../shaders/GravitationalLensing';

export class Engine
{
    constructor(canvas)
    {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);

        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 10000);
        this.camera.position.set(0, 0, 5);
        
        this.renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        this.initializePostProcessing();

        this.previousTime = performance.now();
        this.updateCallbacks = [];

        this.fixedUpdateCallbacks = [];
        this.fixedTimeStep = 1 / 60;
        this.accumulator = 0;

        window.addEventListener('resize', () => { this.resize(); });
    }

    addUpdate(callback)
    {
        this.updateCallbacks.push(callback);
    }

    addFixedUpdate(callback)
    {
        this.fixedUpdateCallbacks.push(callback);
    }

    update(currentTime)
    {
        const deltaTime = Math.min((currentTime - this.previousTime) / 1000, 0.1); // Convert to seconds
        this.previousTime = currentTime;
        this.accumulator += deltaTime;
        // Fixed physics update
        while (this.accumulator >= this.fixedTimeStep)
        {
            for (const callback of this.fixedUpdateCallbacks) { callback(this.fixedTimeStep); }
            this.accumulator -= this.fixedTimeStep;
        }

        // Frame Update
        for (const callback of this.updateCallbacks) { callback(deltaTime); }

        // Rendering
        this.composer.render(deltaTime);
    }

    start()
    {
        this.previousTime = performance.now();
        this.renderer.setAnimationLoop((time) => { this.update(time); });
    }

    resize()
    {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.composer.setSize(window.innerWidth, window.innerHeight);
    }

    initializePostProcessing()
    {
        this.composer = new EffectComposer(this.renderer);
        this.renderPass = new RenderPass(this.scene, this.camera);
        this.bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.25, 0.15, 1.1);
        this.lensingPass = new ShaderPass(GravitationalLensing);
    
        this.outputPass = new OutputPass();
    
        this.composer.addPass(this.renderPass);
        this.composer.addPass(this.lensingPass);
        this.composer.addPass(this.bloomPass);
        this.composer.addPass(this.outputPass);
    }
}