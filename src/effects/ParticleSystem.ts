import * as THREE from 'three';

export class ParticleSystem {
    private scene: THREE.Scene;
    private particles: THREE.Points[] = [];

    constructor(scene: THREE.Scene) {
        this.scene = scene;
    }

    public createNitroEffect(position: THREE.Vector3, direction: THREE.Vector3) {
        const geometry = new THREE.BufferGeometry();
        const count = 50;
        const positions = new Float32Array(count * 3);
        const velocities: THREE.Vector3[] = [];

        for (let i = 0; i < count; i++) {
            positions[i * 3] = position.x;
            positions[i * 3 + 1] = position.y;
            positions[i * 3 + 2] = position.z;

            velocities.push(direction.clone().multiplyScalar(-Math.random() * 0.5));
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({
            color: 0x00ffff,
            size: 0.2,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        const points = new THREE.Points(geometry, material);
        this.scene.add(points);
        this.particles.push(points);

        // Simple cleanup after 1 second
        setTimeout(() => {
            this.scene.remove(points);
            this.particles = this.particles.filter(p => p !== points);
        }, 1000);
    }

    public update() {
        // Update logic for long-lived particles
    }
}
