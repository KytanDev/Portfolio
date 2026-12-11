import * as THREE from 'three';

export class PhysicsBody
{
    constructor(mass = 1)
    {
        if (!Number.isFinite(mass) || mass <= 0)
        {
            throw new Error('Invalid mass');
        }

        this.mass = mass;
        // Linear Physics
        this.position = new THREE.Vector3();
        this.velocity = new THREE.Vector3();
        this.acceleration = new THREE.Vector3();
        this.force = new THREE.Vector3();

        // Rotational Physics
        this.orientation = new THREE.Quaternion();

        this.angularVelocity = new THREE.Vector3();
        this.angularAcceleration = new THREE.Vector3();
        this.torque = new THREE.Vector3();

        this.inertia = mass * 0.5;

        this.rotationDelta = new THREE.Quaternion();
        this.rotationAxis = new THREE.Vector3();
    }

    addForce(force) {this.force.add(force); }
    addTorque(torque) { this.torque.add(torque); }

    addLocalForce(force)
    {
        const worldForce = force.clone();
        worldForce.applyQuaternion(this.orientation);
        this.addForce(worldForce);
    }

    integrate(deltaTime)
    {
        // Calculate acceleration
        this.acceleration.copy(this.force);
        this.acceleration.divideScalar(this.mass);

        // Update velocity
        this.velocity.addScaledVector(this.acceleration, deltaTime);

        // Update position
        this.position.addScaledVector(this.velocity, deltaTime);

        // Reset forces
        this.force.set(0, 0, 0);
        this.integrateRotation(deltaTime);
    }

    integrateRotation(deltaTime)
    {
        // Calculate angular acceleration
        this.angularAcceleration.copy(this.torque);
        this.angularAcceleration.divideScalar(this.inertia);

        // Update angular velocity
        this.angularVelocity.addScaledVector(this.angularAcceleration, deltaTime);

        // Calculate angular speed
        const angularSpeed = this.angularVelocity.length();

        if (angularSpeed > 0.000001)
        {
            this.rotationAxis.copy(this.angularVelocity);
            this.rotationAxis.normalize();

            const angle = angularSpeed * deltaTime;
            this.rotationDelta.setFromAxisAngle(this.rotationAxis, angle);
            this.orientation.multiply(this.rotationDelta);
            this.orientation.normalize();
        }

        // Clear accumulated torque
        this.torque.set(0, 0, 0);
    }
}