import * as THREE from 'three';

export class CameraSystem {
    private camera: THREE.PerspectiveCamera;
    private target: THREE.Object3D;
    private offset: THREE.Vector3 = new THREE.Vector3(0, 3, -8);
    private lookAtOffset: THREE.Vector3 = new THREE.Vector3(0, 1, 5);

    constructor(camera: THREE.PerspectiveCamera, target: THREE.Object3D) {
        this.camera = camera;
        this.target = target;
    }

    public update() {
        const relativeCameraOffset = this.offset.clone().applyQuaternion(this.target.quaternion);
        const cameraPosition = this.target.position.clone().add(relativeCameraOffset);

        this.camera.position.lerp(cameraPosition, 0.1);

        const lookAtPosition = this.target.position.clone().add(this.lookAtOffset.clone().applyQuaternion(this.target.quaternion));
        this.camera.lookAt(lookAtPosition);
    }
}
