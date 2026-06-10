import { Renderer } from './Renderer';
import { Physics } from './Physics';
import { InputManager } from './InputManager';
import { PlayerCar } from '../entities/PlayerCar';
import { AICar } from '../entities/AICar';
import { CameraSystem } from './CameraSystem';
import { Track } from '../entities/Track';
import { Environment } from '../entities/Environment';
import { HUD } from '../ui/HUD';
import { ParticleSystem } from '../effects/ParticleSystem';
import { AudioManager } from '../audio/AudioManager';
import * as THREE from 'three';
import * as CANNON from 'cannon-es';

export enum GameState {
    LOADING,
    MENU,
    GARAGE,
    GAMEPLAY,
    RESULT
}

export class SceneManager {
    public currentState: GameState = GameState.LOADING;
    public renderer: Renderer;
    public physics: Physics;
    public input: InputManager;
    private clock: THREE.Clock;
    private playerCar?: PlayerCar;
    private aiCars: AICar[] = [];
    private cameraSystem?: CameraSystem;
    private hud?: HUD;
    private particles?: ParticleSystem;
    private audio?: AudioManager;
    public track?: Track;
    public environment?: Environment;

    constructor() {
        this.renderer = new Renderer();
        this.physics = new Physics();
        this.input = new InputManager();
        this.clock = new THREE.Clock();

        this.init();
    }

    private init() {
        console.log("Game Initialized");

        this.track = new Track(this.physics.world, this.renderer.scene);
        this.environment = new Environment(this.renderer.scene);

        // Light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        this.renderer.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0x00ffff, 1);
        directionalLight.position.set(50, 100, 50);
        directionalLight.castShadow = true;
        this.renderer.scene.add(directionalLight);

        this.playerCar = new PlayerCar(this.physics.world, this.renderer.scene);
        this.playerCar.chassisBody.position.set(100, 5, 0); // Start on track
        this.cameraSystem = new CameraSystem(this.renderer.camera, this.playerCar.mesh);
        this.hud = new HUD();
        this.particles = new ParticleSystem(this.renderer.scene);
        this.audio = new AudioManager(this.renderer.camera);

        // Add some AI cars
        if (this.track) {
            for (let i = 0; i < 3; i++) {
                const aiCar = new AICar(
                    this.physics.world,
                    this.renderer.scene,
                    this.track.waypoints,
                    new CANNON.Vec3(110 + i * 10, 5, 0)
                );
                this.aiCars.push(aiCar);
            }
        }

        this.changeState(GameState.GAMEPLAY);
        this.animate();
    }

    public changeState(newState: GameState) {
        this.currentState = newState;
        console.log("State changed to:", GameState[newState]);
    }

    private animate() {
        requestAnimationFrame(this.animate.bind(this));

        const deltaTime = Math.min(this.clock.getDelta(), 0.1);

        if (this.currentState === GameState.GAMEPLAY) {
            this.physics.update(deltaTime);
            if (this.playerCar) {
                this.playerCar.updateInput(this.input);
                const speed = this.playerCar.chassisBody.velocity.length() * 3.6; // m/s to km/h
                if (this.hud) {
                    this.hud.update(speed, 100); // Placeholder for nitro
                }
                if (this.input.isNitro() && this.particles) {
                    const carForward = new THREE.Vector3(0, 0, 1).applyQuaternion(this.playerCar.mesh.quaternion);
                    this.particles.createNitroEffect(this.playerCar.mesh.position, carForward);
                }
                if (this.audio) {
                    this.audio.updateEnginePitch(speed);
                }
            }
            this.aiCars.forEach(ai => ai.updateAI());
            if (this.cameraSystem) {
                this.cameraSystem.update();
            }
        }

        this.renderer.render();
    }
}
