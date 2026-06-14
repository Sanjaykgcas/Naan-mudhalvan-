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
        this.speedElement.setAttribute('aria-label', 'Current Speed: 0 KM/H');
        this.speedElement.style.fontSize = '48px';
        this.speedElement.innerHTML = '0 <span style="font-size: 20px">KM/H</span>';
        hudContainer.appendChild(this.speedElement);

        const nitroLabel = document.createElement('div');
        nitroLabel.textContent = 'NITRO';
        nitroLabel.style.fontSize = '12px';
        nitroLabel.style.marginTop = '10px';
        nitroLabel.style.letterSpacing = '2px';
        hudContainer.appendChild(nitroLabel);

        this.nitroElement = document.createElement('div');
        this.nitroElement.style.width = '200px';
        this.nitroElement.style.height = '10px';
        this.nitroElement.style.border = '1px solid #00ffff';
        this.nitroElement.style.marginLeft = 'auto';
        this.nitroElement.style.marginTop = '2px';

        this.nitroBar = document.createElement('div');
        this.nitroBar.setAttribute('role', 'progressbar');
        this.nitroBar.setAttribute('aria-label', 'Nitro Level');
        this.nitroBar.setAttribute('aria-valuemin', '0');
        this.nitroBar.setAttribute('aria-valuemax', '100');
        this.nitroBar.setAttribute('aria-valuenow', '100');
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
        this.speedElement.setAttribute('aria-label', `Current Speed: ${roundedSpeed} KM/H`);

        const roundedNitro = Math.floor(nitro);
        this.nitroBar.style.width = `${roundedNitro}%`;
        this.nitroBar.setAttribute('aria-valuenow', roundedNitro.toString());

        if (nitro < 20) {
            this.nitroBar.style.backgroundColor = '#ff00ff';
        } else {
            this.nitroBar.style.backgroundColor = '#00ffff';
        }
    }
}
