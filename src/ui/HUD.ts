export class HUD {
    private speedElement: HTMLElement;
    private nitroElement: HTMLElement;
    private nitroBar: HTMLElement;

    constructor() {
        const hudContainer = document.createElement('div');
        hudContainer.id = 'hud';
        hudContainer.setAttribute('role', 'region');
        hudContainer.setAttribute('aria-label', 'Game HUD');
        hudContainer.style.position = 'absolute';
        hudContainer.style.bottom = '20px';
        hudContainer.style.right = '20px';
        hudContainer.style.color = '#00ffff';
        hudContainer.style.fontFamily = 'monospace';
        hudContainer.style.textAlign = 'right';
        hudContainer.style.pointerEvents = 'none';
        hudContainer.style.textShadow = '0 0 10px #00ffff';

        this.speedElement = document.createElement('div');
        this.speedElement.style.fontSize = '48px';
        this.speedElement.setAttribute('aria-label', 'Current Speed');
        this.speedElement.innerHTML = '0 <span style="font-size: 20px">KM/H</span>';
        hudContainer.appendChild(this.speedElement);

        const nitroLabel = document.createElement('div');
        nitroLabel.textContent = 'NITRO';
        nitroLabel.style.fontSize = '14px';
        nitroLabel.style.marginTop = '10px';
        hudContainer.appendChild(nitroLabel);

        this.nitroElement = document.createElement('div');
        this.nitroElement.setAttribute('role', 'progressbar');
        this.nitroElement.setAttribute('aria-label', 'Nitro Level');
        this.nitroElement.setAttribute('aria-valuemin', '0');
        this.nitroElement.setAttribute('aria-valuemax', '100');
        this.nitroElement.setAttribute('aria-valuenow', '100');
        this.nitroElement.style.marginTop = '4px';
        this.nitroElement.style.width = '200px';
        this.nitroElement.style.height = '10px';
        this.nitroElement.style.border = '1px solid #00ffff';
        this.nitroElement.style.marginLeft = 'auto';

        this.nitroBar = document.createElement('div');
        this.nitroBar.style.width = '100%';
        this.nitroBar.style.height = '100%';
        this.nitroBar.style.backgroundColor = '#00ffff';
        this.nitroBar.style.transition = 'width 0.1s linear';
        this.nitroElement.appendChild(this.nitroBar);

        hudContainer.appendChild(this.nitroElement);
        document.getElementById('ui-layer')?.appendChild(hudContainer);
    }

    public update(speed: number, nitro: number) {
        const roundedSpeed = Math.floor(speed);
        this.speedElement.innerHTML = `${roundedSpeed} <span style="font-size: 20px">KM/H</span>`;
        this.speedElement.setAttribute('aria-valuenow', roundedSpeed.toString());

        const clampedNitro = Math.max(0, Math.min(100, Math.floor(nitro)));
        this.nitroBar.style.width = `${clampedNitro}%`;
        this.nitroElement.setAttribute('aria-valuenow', clampedNitro.toString());

        if (nitro < 20) {
            this.nitroBar.style.backgroundColor = '#ff00ff';
        } else {
            this.nitroBar.style.backgroundColor = '#00ffff';
        }
    }
}
