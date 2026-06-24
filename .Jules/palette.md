## 2025-06-24 - HUD Accessibility in Fast-Paced 3D Games
**Learning:** For accessibility in fast-paced 3D games, HUD elements like progress bars must map visual states to `aria-valuenow` and `role='progressbar'`. Avoid using `aria-live='polite'` or `role='status'` for high-frequency metrics like speedometers to prevent screen reader announcement flooding. Adding a persistent text label (e.g., 'NITRO') above progress bars improves user intuition and visual clarity.
**Action:** Always synchronize ARIA attributes with dynamic visual updates in HUD components.
