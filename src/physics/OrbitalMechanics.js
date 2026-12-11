import * as THREE from 'three';

export class OrbitalMechanics
{
    static calculateOrbitalSpeed(source, radius)
    {
        return Math.sqrt((source.G * source.mass) / radius);
    }

    static calculateEscapeSpeed(source, radius)
    {
        return Math.sqrt((2 * source.G * source.mass) / radius);
    }

    static calculateOrbitalVelocity(source, position, orbitNormal = new THREE.Vector3(0, 1, 0))
    {
        const radial = new THREE.Vector3();
        radial.subVectors(position, source.position);
        const radius = radial.length();

        if (radius <= source.radius) { throw new Error('Invalid orbital radius'); }

        radial.normalize();

        const tangent = new THREE.Vector3();
        tangent.crossVectors(orbitNormal, radial);

        if (tangent.lengthSq() < 0.000001) { throw new Error("Invalid orbital plane"); }
        tangent.normalize();

        const speed = this.calculateOrbitalSpeed(source, radius);
        return tangent.multiplyScalar(speed);
    }
}