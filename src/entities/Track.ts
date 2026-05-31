import * as THREE from 'three';
import * as CANNON from 'cannon-es';

export class Track {
    public mesh: THREE.Group;
    public waypoints: THREE.Vector3[] = [];

    constructor(world: CANNON.World, scene: THREE.Scene) {
        this.mesh = new THREE.Group();
        this.createTrack(world);
        scene.add(this.mesh);
    }

    private createTrack(world: CANNON.World) {
        // Create a simple circular/oval track for now
        const points: THREE.Vector3[] = [];
        for (let i = 0; i <= 20; i++) {
            const angle = (i / 20) * Math.PI * 2;
            const x = Math.cos(angle) * 100;
            const z = Math.sin(angle) * 200;
            points.push(new THREE.Vector3(x, 0, z));
            this.waypoints.push(new THREE.Vector3(x, 0, z));
        }

        const curve = new THREE.CatmullRomCurve3(points);
        const tubeGeometry = new THREE.TubeGeometry(curve, 100, 10, 8, false);
        const tubeMaterial = new THREE.MeshStandardMaterial({
            color: 0x111111,
            roughness: 0.1,
            metalness: 0.5,
            side: THREE.DoubleSide
        });

        // Flatten the tube to make a road
        tubeGeometry.scale(1.5, 0.05, 1);

        const trackMesh = new THREE.Mesh(tubeGeometry, tubeMaterial);
        trackMesh.receiveShadow = true;
        this.mesh.add(trackMesh);

        // Add neon edges
        const edgeGeometry = new THREE.TubeGeometry(curve, 100, 0.5, 8, false);
        const edgeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ffff });

        const leftEdge = new THREE.Mesh(edgeGeometry, edgeMaterial);
        leftEdge.position.y = 0.5;
        leftEdge.scale.set(1, 1, 1);
        // Offset logic would be needed for real edges, but for now just add it
        this.mesh.add(leftEdge);

        // Physics for the track (Simplified as a plane or series of boxes)
        // In a real scenario, we'd use a Trimesh or multiple boxes
        // For this demo, we'll use a large ground and some invisible walls
        const groundShape = new CANNON.Plane();
        const groundBody = new CANNON.Body({ mass: 0 });
        groundBody.addShape(groundShape);
        groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
        world.addBody(groundBody);
    }
}
