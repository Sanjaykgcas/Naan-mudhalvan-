import * as THREE from 'three';

export class AudioManager {
    private listener: THREE.AudioListener;
    private engineSound?: THREE.PositionalAudio;

    constructor(camera: THREE.Camera) {
        this.listener = new THREE.AudioListener();
        camera.add(this.listener);
    }

    public playEngineSound(mesh: THREE.Object3D) {
        // In a real browser environment, we'd load an actual audio file
        // For this setup, we'll initialize the object but won't be able to play without user interaction and asset
        this.engineSound = new THREE.PositionalAudio(this.listener);
        mesh.add(this.engineSound);
    }

    public updateEnginePitch(_speed: number) {
        if (this.engineSound) {
            // Adjust pitch based on speed
            // const pitch = 0.5 + (_speed / 200);
            // this.engineSound.setPlaybackRate(pitch); // Requires buffer to be set
        }
    }
}
