import './style.css';
import * as THREE from 'three';

import { Engine } from './core/Engine.js';
import { Input } from './core/Input.js';

import { Starfield } from './entities/Starfield.js';
import { Spacecraft } from './entities/Spacecraft.js';
import { BlackHole } from './entities/BlackHole.js';
import { Satellite } from './entities/Satellite.js';
import { AccretionDisk } from './effects/AccretionDisk.js';

import { PhysicsWorld } from './physics/PhysicsWorld.js';
import { FlightController } from './controllers/FlightController.js';
import { LensingController } from './controllers/LensingController.js';

// Core Systems
const canvas = document.getElementById("viewport");

const engine = new Engine(canvas);
const input = new Input();
const physicsWorld = new PhysicsWorld();

// Universe
const starfield = new Starfield(15000, 4000);
engine.scene.add(starfield.mesh);

// Black Hole
const blackHole = new BlackHole(new THREE.Vector3(0, 0, -150), 50000, 8);
engine.scene.add(blackHole.mesh);
physicsWorld.addGravitySource(blackHole.gravity);
const lensingController = new LensingController(engine, blackHole);

// Accretion Disk
const accretionDisk = new AccretionDisk(blackHole.gravity, 50000);
engine.scene.add(accretionDisk.mesh);

// Satellites
const satellites = [];
const satelliteCount = 8;

for (let i = 0; i < satelliteCount; i++)
{
    const radius = 30 + i * 8;
    const angle = (i / satelliteCount) * Math.PI * 2;
    const satellite = new Satellite(blackHole.gravity, radius, angle);

    satellites.push(satellite);
    physicsWorld.addBody(satellite.body);
    engine.scene.add(satellite.trail.mesh);
    engine.scene.add(satellite.mesh);
}

// Spacecraft
const spacecraft = new Spacecraft(10);

physicsWorld.addBody(spacecraft.body);
engine.scene.add(spacecraft.mesh);

// Flight Controller
const controller = new FlightController(spacecraft, input);

// Debug Grid
//const grid = new THREE.GridHelper(100, 100);
//grid.position.set(0, -3, 0);
//engine.scene.add(grid);

// Camera properties
const cameraOffset = new THREE.Vector3(0, 3, 7);
const cameraPosition = new THREE.Vector3();
const cameraUp = new THREE.Vector3();

// Physics Simulation
engine.addFixedUpdate((deltaTime) =>
{
    controller.update(deltaTime);
    physicsWorld.step(deltaTime);
    accretionDisk.step(deltaTime);
    for (const satellite of satellites)
    {
        satellite.recordTrail(deltaTime);
    }
});

// Rendering update
engine.addUpdate(() =>
{
    spacecraft.update();
    accretionDisk.update();
    for (const satellite of satellites)
    {
        satellite.update();
    }

    cameraPosition.copy(cameraOffset);
    cameraPosition.applyQuaternion(spacecraft.body.orientation);
    
    cameraPosition.add(spacecraft.body.position);
    engine.camera.position.copy(cameraPosition);

    cameraUp.set(0, 1, 0);
    cameraUp.applyQuaternion(spacecraft.body.orientation);
    engine.camera.up.copy(cameraUp);
    engine.camera.lookAt(spacecraft.body.position);
    lensingController.update();
});

engine.start();