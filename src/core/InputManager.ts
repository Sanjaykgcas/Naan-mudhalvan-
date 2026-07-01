export class InputManager {
    public keys: { [key: string]: boolean } = {};

    constructor() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
    }

    public isKeyDown(code: string): boolean {
        return !!this.keys[code];
    }

    public getAxisX(): number {
        let axis = 0;
        if (this.isKeyDown('ArrowLeft') || this.isKeyDown('KeyA')) axis -= 1;
        if (this.isKeyDown('ArrowRight') || this.isKeyDown('KeyD')) axis += 1;
        return axis;
    }

    public getAxisY(): number {
        let axis = 0;
        if (this.isKeyDown('ArrowUp') || this.isKeyDown('KeyW')) axis += 1;
        if (this.isKeyDown('ArrowDown') || this.isKeyDown('KeyS')) axis -= 1;
        return axis;
    }

    public isNitro(): boolean {
        return this.isKeyDown('ShiftLeft') || this.isKeyDown('Space');
    }
}
