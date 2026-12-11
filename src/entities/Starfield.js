import * as THREE from 'three';

export class Starfield
{
    constructor(count = 15000, radius = 4000)
    {
        this.count = count;
        this.radius = radius;
        this.geometry = new THREE.BufferGeometry();

        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++)
        {
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);

            positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = radius * Math.cos(phi);
        }

        this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        this.material = new THREE.PointsMaterial({ color: 0xffffff, size: 1.5, sizeAttenuation: false });
        this.mesh = new THREE.Points(this.geometry, this.material);
    }
}