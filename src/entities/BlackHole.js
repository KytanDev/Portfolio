import * as THREE from 'three';
import { GravitySource } from '../physics/GravitySource.js'

export class BlackHole
{
    constructor(position, mass = 50000, radius = 8)
    {
        this.gravity = new GravitySource(position, mass, radius);
        this.mesh = new THREE.Group();
        this.mesh.position.copy(position);
        
        this.radius = radius;
        this.createGeometry();
    }

    createGeometry()
    {
        const geometry = new THREE.SphereGeometry(this.radius, 48, 48);
        const material = new THREE.MeshBasicMaterial({color: 0x000000});
        const sphere = new THREE.Mesh(geometry, material);
        this.mesh.add(sphere);
    }
}