import { Car } from './Car';
import * as CANNON from 'cannon-es';
import * as THREE from 'three';

export class AICar extends Car {
    private waypoints: THREE.Vector3[];
    private currentWaypointIndex: number = 0;
    private maxForce = 1200;
    private maxSteerVal = 0.4;

    constructor(world: CANNON.World, scene: THREE.Scene, waypoints: THREE.Vector3[], startPosition: CANNON.Vec3) {
        super(world, scene, startPosition);
        this.waypoints = waypoints;
    }

    public updateAI() {
        if (this.waypoints.length === 0) return;

        const target = this.waypoints[this.currentWaypointIndex];
        const carPos = new THREE.Vector3(this.chassisBody.position.x, this.chassisBody.position.y, this.chassisBody.position.z);

        // Distance to target
        if (carPos.distanceTo(target) < 20) {
            this.currentWaypointIndex = (this.currentWaypointIndex + 1) % this.waypoints.length;
        }

        // Steering logic
        const localTarget = target.clone().sub(carPos);
        const carRight = new THREE.Vector3(1, 0, 0).applyQuaternion(this.mesh.quaternion);

        const dot = carRight.dot(localTarget.normalize());
        const steer = THREE.MathUtils.clamp(dot * 5, -this.maxSteerVal, this.maxSteerVal);

        this.vehicle.setSteeringValue(-steer, 0);
        this.vehicle.setSteeringValue(-steer, 1);

        // Simple acceleration
        this.vehicle.applyEngineForce(this.maxForce, 2);
        this.vehicle.applyEngineForce(this.maxForce, 3);

        super.update();
    }
}
