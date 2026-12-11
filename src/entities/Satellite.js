import * as THREE from 'three';

import { PhysicsBody } from '../physics/PhysicsBody.js';
import { OrbitalMechanics } from '../physics/OrbitalMechanics.js';
import { OrbitTrail } from '../effects/OrbitTrail.js';

export class Satellite
{
    constructor(source, radius, angle = 0, color = 0x9b59ff)
    {
        this.body = new PhysicsBody(1);
        this.body.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        this.body.position.add(source.position);

        this.body.velocity.copy(OrbitalMechanics.calculateOrbitalVelocity(source, this.body.position));
        this.body.velocity.multiplyScalar(1.5);
        this.mesh = new THREE.Group();

        this.trail = new OrbitTrail(500, color);
        this.trailTimer = 0;
        this.trailInterval = 0.05;

        this.update();
    }

    createGeometry(color)
    {
        const geometry = new THREE.IcosahedronGeometry(1.5, 0);
        const material = new THREE.MeshBasicMaterial({color: color, wireframe: true});
        const core = new THREE.Mesh(geometry, material);
        this.mesh.add(core);
    }

    update()
    {
        this.mesh.position.copy(this.body.position);
    }

    recordTrail(deltaTime)
    {
        this.trailTimer += deltaTime;
        if (this.trailTimer >= this.trailInterval)
        {
            this.trailTimer -= this.trailInterval;
            this.trail.addPoint(this.body.position);
        }
    }
}