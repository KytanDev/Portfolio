export class PhysicsWorld
{
    constructor() 
    { 
        this.bodies = []; 
        this.gravitySources = [];
    }

    addBody(body) { this.bodies.push(body); }

    addGravitySource(source)
    {
        this.gravitySources.push(source);
    }

    step(deltaTime)
    {
        for (const body of this.bodies)
        {
            for (const source of this.gravitySources)
            {
                source.applyGravity(body);
            }

            body.integrate(deltaTime);
        }
    }
}