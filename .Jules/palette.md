## 2025-06-04 - HUD Accessibility in 3D Games
**Learning:** For accessibility in fast-paced 3D games, HUD elements like progress bars must map visual states to `aria-valuenow` and `role='progressbar'`. Avoid using `aria-live='polite'` for high-frequency metrics like speedometers to prevent screen reader announcement flooding. Adding a persistent text label (e.g., 'NITRO') above progress bars improves user intuition.
**Action:** Always synchronize ARIA attributes in the `update` loop of HUD components and ensure descriptive labels are present for icon-only or bar-only elements.
