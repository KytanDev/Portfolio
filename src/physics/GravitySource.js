import * as THREE from 'three';

export class GravitySource
{
    constructor(position, mass, radius)
    {
        this.position = position.clone();
        this.mass = mass;
        this.radius = radius;

        this.G = 1;

        this.direction = new THREE.Vector3();
        this.force = new THREE.Vector3();
    }

    applyGravity(body)
    {
        this.direction.subVectors(this.position, body.position);
        const distanceSquared = Math.max(this.direction.lengthSq(), this.radius * this.radius);
        const magnitude = (this.G * this.mass * body.mass) / distanceSquared;

        this.direction.normalize();
        this.force.copy(this.direction);
        this.force.multiplyScalar(magnitude);
        body.addForce(this.force);
    }
}