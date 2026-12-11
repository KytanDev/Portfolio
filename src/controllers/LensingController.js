import * as THREE from 'three';

export class LensingController
{
    constructor(engine, blackHole)
    {
        this.engine = engine;
        this.blackHole = blackHole;

        this.uniforms = engine.lensingPass.uniforms;

        this.projectedPosition = new THREE.Vector3();
        this.cameraSpacePosition = new THREE.Vector3();

        this.strength = 0.5;
    }

    update()
    {
        const camera = this.engine.camera;
        const center = this.blackHole.gravity.position;

        camera.updateMatrixWorld();

        this.cameraSpacePosition.copy(center);

        this.cameraSpacePosition.applyMatrix4(camera.matrixWorldInverse);

        const depth = -this.cameraSpacePosition.z;

        if (depth <= camera.near || camera.position.distanceTo(center) <= this.blackHole.radius)
        {
            this.uniforms.uEnabled.value = 0.0;
            return;
        }

        this.uniforms.uEnabled.value = 1.0;

        this.projectedPosition.copy(center);
        this.projectedPosition.project(camera);

        this.uniforms.uCenter.value.set(this.projectedPosition.x * 0.5 + 0.5, this.projectedPosition.y * 0.5 + 0.5);

        const fov = THREE.MathUtils.degToRad(camera.fov);

        const screenRadius = this.blackHole.radius / (2 * depth * Math.tan(fov / 2));

        this.uniforms.uRadius.value = screenRadius;
        this.uniforms.uStrength.value = this.strength;
        this.uniforms.uAspect.value = camera.aspect;
    }
}