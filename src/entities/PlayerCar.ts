import { Car } from './Car';
import { InputManager } from '../core/InputManager';
import * as CANNON from 'cannon-es';
import * as THREE from 'three';

export class PlayerCar extends Car {
    private maxSteerVal = 0.5;
    private maxForce = 1500;
    private brakeForce = 100;
    private nitroMultiplier = 2;

    constructor(world: CANNON.World, scene: THREE.Scene) {
        super(world, scene, new CANNON.Vec3(0, 2, 0));
    }

    public updateInput(input: InputManager) {
        const steer = input.getAxisX() * this.maxSteerVal;
        const engineForce = input.getAxisY() * this.maxForce * (input.isNitro() ? this.nitroMultiplier : 1);
        const braking = input.isKeyDown('KeyS') && this.chassisBody.velocity.z > 0 ? this.brakeForce : 0;

        // Front wheels steering
        this.vehicle.setSteeringValue(-steer, 0);
        this.vehicle.setSteeringValue(-steer, 1);

        // Rear wheels driving
        this.vehicle.applyEngineForce(engineForce, 2);
        this.vehicle.applyEngineForce(engineForce, 3);

        this.vehicle.setBrake(braking, 0);
        this.vehicle.setBrake(braking, 1);
        this.vehicle.setBrake(braking, 2);
        this.vehicle.setBrake(braking, 3);

        super.update();
    }
}
