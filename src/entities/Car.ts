import * as CANNON from 'cannon-es';
import * as THREE from 'three';

export class Car {
    public chassisBody: CANNON.Body;
    public vehicle: CANNON.RaycastVehicle;
    public wheelBodies: CANNON.Body[] = [];
    public mesh: THREE.Group;
    public wheelMeshes: THREE.Mesh[] = [];

    constructor(world: CANNON.World, scene: THREE.Scene, position: CANNON.Vec3 = new CANNON.Vec3(0, 5, 0)) {
        // Chassis
        const chassisShape = new CANNON.Box(new CANNON.Vec3(1, 0.5, 2));
        this.chassisBody = new CANNON.Body({ mass: 150 });
        this.chassisBody.addShape(chassisShape);
        this.chassisBody.position.copy(position);
        this.chassisBody.angularVelocity.set(0, 0, 0);
        world.addBody(this.chassisBody);

        // Vehicle
        this.vehicle = new CANNON.RaycastVehicle({
            chassisBody: this.chassisBody,
            indexForwardAxis: 2,
            indexRightAxis: 0,
            indexUpAxis: 1
        });

        const wheelOptions = {
            radius: 0.5,
            directionLocal: new CANNON.Vec3(0, -1, 0),
            suspensionStiffness: 30,
            suspensionRestLength: 0.3,
            frictionSlip: 1.4,
            dampingRelaxation: 2.3,
            dampingCompression: 4.4,
            maxSuspensionForce: 100000,
            rollInfluence:  0.01,
            axleLocal: new CANNON.Vec3(1, 0, 0),
            chassisConnectionPointLocal: new CANNON.Vec3(1, 1, 0),
            maxSuspensionTravel: 0.3,
            customSlidingRotationalSpeed: -30,
            useCustomSlidingRotationalSpeed: true
        };

        // Front Left
        wheelOptions.chassisConnectionPointLocal.set(-1, -0.2, 1.2);
        this.vehicle.addWheel(wheelOptions);

        // Front Right
        wheelOptions.chassisConnectionPointLocal.set(1, -0.2, 1.2);
        this.vehicle.addWheel(wheelOptions);

        // Rear Left
        wheelOptions.chassisConnectionPointLocal.set(-1, -0.2, -1.2);
        this.vehicle.addWheel(wheelOptions);

        // Rear Right
        wheelOptions.chassisConnectionPointLocal.set(1, -0.2, -1.2);
        this.vehicle.addWheel(wheelOptions);

        this.vehicle.addToWorld(world);

        // Three.js Mesh (Simple Box for Chassis)
        this.mesh = new THREE.Group();
        const chassisMesh = new THREE.Mesh(
            new THREE.BoxGeometry(2, 1, 4),
            new THREE.MeshStandardMaterial({ color: 0x00ffcc, metalness: 0.8, roughness: 0.2 })
        );
        chassisMesh.castShadow = true;
        this.mesh.add(chassisMesh);
        scene.add(this.mesh);

        // Wheels Meshes
        const wheelGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.4, 24);
        wheelGeometry.rotateZ(Math.PI / 2);
        const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });

        for (let i = 0; i < 4; i++) {
            const wheelMesh = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheelMesh.castShadow = true;
            this.wheelMeshes.push(wheelMesh);
            scene.add(wheelMesh);
        }
    }

    public update() {
        this.mesh.position.copy(this.chassisBody.position as any);
        this.mesh.quaternion.copy(this.chassisBody.quaternion as any);

        for (let i = 0; i < this.vehicle.wheelInfos.length; i++) {
            this.vehicle.updateWheelTransform(i);
            const t = this.vehicle.wheelInfos[i].worldTransform;
            this.wheelMeshes[i].position.copy(t.position as any);
            this.wheelMeshes[i].quaternion.copy(t.quaternion as any);
        }
    }
}
