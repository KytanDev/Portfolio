import * as THREE from 'three';
import { PhysicsBody } from '../physics/PhysicsBody.js';

export class Spacecraft
{
    constructor(mass = 10)
    {
        this.body = new PhysicsBody(mass);
        this.mesh = new THREE.Group();
        this.createGeometry();
    }

    createGeometry() 
    {
        // Hull
        const hullMaterial = new THREE.MeshBasicMaterial({ color: 0x9b59ff, wireframe: true });
        const hullGeometry = new THREE.ConeGeometry(0.45, 2.5, 4);
        const hull = new THREE.Mesh(hullGeometry, hullMaterial);
        hull.rotation.x = -Math.PI / 2;
        this.mesh.add(hull);

        // Wings
        const wingGeometry = new THREE.BufferGeometry();
        const vertices = new Float32Array
        ([
            // Left Wing
            -0.2, 0, -0.6,
            -1.3, 0, 1.0,
            -0.2, 0, 0.8,

            // Right Wing
            0.2, 0, -0.6,
            0.2, 0, 0.8,
            1.3, 0, 1.0
        ]);
        wingGeometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        const wings = new THREE.Mesh(wingGeometry, hullMaterial);
        this.mesh.add(wings);

        // Thrusters
        const thrusterGeometry = new THREE.CylinderGeometry(0.15, 0.2, 0.6, 8);
        const thrusterMaterial = new THREE.MeshBasicMaterial({ color: 0x40e0d0, wireframe: true });
        for (const side of [-1, 1])
        {
            const thruster = new THREE.Mesh(thrusterGeometry, thrusterMaterial);
            thruster.rotation.x = Math.PI / 2;
            thruster.position.set(side * 0.35, 0, 1.0);
            this.mesh.add(thruster);
        }
    }

    update()
    {
        this.mesh.position.copy(this.body.position);
        this.mesh.quaternion.copy(this.body.orientation);
    }
}