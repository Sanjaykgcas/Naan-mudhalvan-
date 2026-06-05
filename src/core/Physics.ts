import * as CANNON from 'cannon-es';

export class Physics {
    public world: CANNON.World;

    constructor() {
        this.world = new CANNON.World();
        this.world.gravity.set(0, -9.82, 0);
        this.world.broadphase = new CANNON.SAPBroadphase(this.world);
        (this.world.solver as CANNON.GSSolver).iterations = 10;
        this.world.defaultContactMaterial.friction = 0.1;
    }

    public update(deltaTime: number) {
        // Use a fixed time step for stability
        this.world.step(1 / 60, deltaTime, 3);
    }
}
