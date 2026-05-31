import * as THREE from 'three';

export class Environment {
    constructor(scene: THREE.Scene) {
        this.createBuildings(scene);
        this.addAtmosphere(scene);
    }

    private createBuildings(scene: THREE.Scene) {
        const buildingGeometry = new THREE.BoxGeometry(1, 1, 1);
        for (let i = 0; i < 200; i++) {
            const h = 10 + Math.random() * 50;
            const w = 5 + Math.random() * 10;
            const material = new THREE.MeshStandardMaterial({
                color: 0x050505,
                emissive: new THREE.Color(Math.random() > 0.8 ? 0x00ffff : 0xff00ff),
                emissiveIntensity: 0.2
            });
            const building = new THREE.Mesh(buildingGeometry, material);
            building.scale.set(w, h, w);

            const angle = Math.random() * Math.PI * 2;
            const radius = 150 + Math.random() * 300;
            building.position.set(
                Math.cos(angle) * radius,
                h / 2,
                Math.sin(angle) * radius
            );

            building.castShadow = true;
            building.receiveShadow = true;
            scene.add(building);
        }
    }

    private addAtmosphere(scene: THREE.Scene) {
        const starGeometry = new THREE.BufferGeometry();
        const starMaterial = new THREE.PointsMaterial({ color: 0xffffff });
        const starVertices = [];
        for (let i = 0; i < 10000; i++) {
            const x = THREE.MathUtils.randFloatSpread(2000);
            const y = THREE.MathUtils.randFloatSpread(2000);
            const z = THREE.MathUtils.randFloatSpread(2000);
            starVertices.push(x, y, z);
        }
        starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
        const stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);
    }
}
