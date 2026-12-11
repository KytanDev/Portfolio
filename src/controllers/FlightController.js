import * as THREE from 'three';

export class FlightController
{
    constructor(spacecraft, input)
    {
        this.spacecraft = spacecraft;
        this.input = input;

        this.trust = 30;
        this.rotationPower = 5;
        this.boostMultiplier = 4;

        this.force = new THREE.Vector3();
        this.torque = new THREE.Vector3();
    }

    update(deltaTime)
    {
        this.handleMovement();
        this.handleRotation();
        this.handleBreaking();
    }

    handleMovement()
    {
        this.force.set(0, 0, 0);

        if (this.input.isKeyDown('KeyW'))
        {
            this.force.z -= 1;
        } 

        if (this.input.isKeyDown('KeyS'))
        {
            this.force.z += 1;
        }

        if (this.input.isKeyDown('KeyA'))
        {
            this.force.x -= 1;
        }

        if (this.input.isKeyDown('KeyD'))
        {
            this.force.x += 1;
        }

        if (this.input.isKeyDown('Space'))
        {
            this.force.y += 1;
        }

        if (this.input.isKeyDown('ControlLeft'))
        {
            this.force.y -= 1;
        }

        this.force.normalize();
        this.force.multiplyScalar(this.trust);

        if (this.input.isKeyDown('ShiftLeft'))
        {
            this.force.multiplyScalar(this.boostMultiplier);
        }

        this.spacecraft.body.addLocalForce(this.force);
    }

    handleRotation()
    {
        this.torque.set(0, 0, 0);

        if (this.input.isKeyDown('ArrowUp'))
        {
            this.torque.x -= 1;
        }

        if (this.input.isKeyDown('ArrowDown'))
        {
            this.torque.x += 1;
        }

        if (this.input.isKeyDown('ArrowLeft'))
        {
            this.torque.y += 1;
        }

        if (this.input.isKeyDown('ArrowRight'))
        {
            this.torque.y -= 1;
        }

        if (this.input.isKeyDown('KeyQ'))
        {
            this.torque.z += 1;
        }

        if (this.input.isKeyDown('KeyE'))
        {
            this.torque.z -= 1;
        }

        this.torque.normalize();
        this.torque.multiplyScalar(this.rotationPower);

        this.spacecraft.body.addTorque(this.torque);

        if (this.torque.lengthSq() === 0)
        {
            const body = this.spacecraft.body;
            const counterTorque = body.angularVelocity.clone();
            counterTorque.multiplyScalar(-body.inertia * 4);
            body.addTorque(counterTorque);
        }
    }

    handleBreaking()
    {
        if (this.input.isKeyDown('KeyF'))
        {
            const body = this.spacecraft.body;
            const brakeForce = body.velocity.clone();
            brakeForce.multiplyScalar(-body.mass * 3);
            body.addForce(brakeForce);
        }
    }
}