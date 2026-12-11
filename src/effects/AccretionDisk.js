import * as THREE from 'three';

export class AccretionDisk
{
    constructor(source, count = 50000)
    {
        this.source = source;
        this.count = count;

        this.innerRadius = source.radius * 1.5;
        this.outerRadius = source.radius * 4.5;

        this.positions = new Float32Array(count * 3);
        this.velocities = new Float32Array(count * 3);
        this.colors = new Float32Array(count * 3);

        this.geometry = new THREE.BufferGeometry();

        this.initializeParticles();
        this.createMesh();
    }

    initializeParticles()
    {
        const center = this.source.position;
        const mu = this.source.G * this.source.mass;

        const innerColor = new THREE.Color(0xffeeff);
        const outerColor = new THREE.Color(0x5920bd);

        const particleColor = new THREE.Color();

        for (let i = 0; i < this.count; i++)
        {
            const index = i * 3;
            const angle = Math.random() * Math.PI * 2;
            const radius = this.innerRadius + Math.random() * (this.outerRadius - this.innerRadius);

            const height = (Math.random() - 0.5) * 0.8;

            const cos = Math.cos(angle);
            const sin = Math.sin(angle);

            // Initial Position
            this.positions[index] = center.x + cos * radius;
            this.positions[index + 1] = center.y + height;
            this.positions[index + 2] = center.z + sin * radius;

            // Initial orbital velocity
            const speed = Math.sqrt(mu / radius);

            this.velocities[index] = sin * speed;
            this.velocities[index + 1] = 0;
            this.velocities[index + 2] = -cos * speed;

            const t = (radius - this.innerRadius) / (this.outerRadius - this.innerRadius);

            particleColor.copy(innerColor);
            particleColor.lerp(outerColor, t);

            this.colors[index] = particleColor.r;
            this.colors[index + 1] = particleColor.g;
            this.colors[index + 2] = particleColor.b;
        }
    }

    createMesh()
    {
        this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage));
        this.geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));

        const material = new THREE.PointsMaterial
        ({
            size: 0.15,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            sizeAttenuation: true
        });

        this.mesh = new THREE.Points(this.geometry, material);
        this.mesh.frustumCulled = false;
    }

    step(deltaTime)
    {
        const center = this.source.position;
        const mu = this.source.G * this.source.mass;
        const minimumDistanceSquared = this.source.radius * this.source.radius;

        const positions = this.positions;
        const velocities = this.velocities;

        for (let i = 0; i < positions.length; i += 3)
        {
            // Direction towards gravity source
            const dx = center.x - positions[i];
            const dy = center.y - positions[i + 1];
            const dz = center.z - positions[i + 2];

            const distanceSquared = dx * dx + dy * dy + dz * dz;
            if (distanceSquared < 0.000001) { continue; }

            const distance = Math.sqrt(distanceSquared);
            const safeDistanceSquared = Math.max(distanceSquared, minimumDistanceSquared);

            const gravity = mu / (safeDistanceSquared * distance);

            // Integrate velocity
            velocities[i] += dx * gravity * deltaTime;
            velocities[i + 1] += dy * gravity * deltaTime;
            velocities[i + 2] += dz * gravity * deltaTime;

            // Integrate position
            positions[i] +=  velocities[i] * deltaTime;
            positions[i + 1] += velocities[i + 1] * deltaTime;
            positions[i + 2] += velocities[i + 2] * deltaTime;
        }
    }

    update()
    {
        this.geometry.attributes.position.needsUpdate = true;
    }
}