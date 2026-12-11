import * as THREE from 'three';

export class OrbitTrail
{
    constructor(maxPoints = 500, color = 0x9b59ff)
    {
        this.maxPoints = maxPoints;
        this.count = 0;

        this.positions = new Float32Array(maxPoints * 3);
        
        this.geometry = new THREE.BufferGeometry();
        this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage));
        this.geometry.setDrawRange(0, 0);

        this.material = new THREE.LineBasicMaterial({color: color, transparent: true, opacity: 0.35});
        this.mesh = new THREE.Line(this.geometry, this.material);
        this.mesh.frustumCulled = false;
    }

    addPoint(position)
    {
        if (this.count === this.maxPoints)
        {
            this.positions.copyWithin(0, 3);
            this.count--;
        }

        const index = this.count * 3;

        this.positions[index] = position.x;
        this.positions[index + 1] = position.y;
        this.positions[index + 2] = position.z;

        this.count++;
        this.geometry.attributes.position.needsUpdate = true;
        this.geometry.setDrawRange(0, this.count);
    }
}