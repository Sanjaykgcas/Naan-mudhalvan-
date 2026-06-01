## 2025-05-23 - HUD Accessibility and Visual Clarity
**Learning:** For accessibility in fast-paced 3D games, HUD elements like progress bars must map visual states to `aria-valuenow` and `role='progressbar'`. Avoid using `aria-live='polite'` or `role='status'` for high-frequency metrics like speedometers to prevent screen reader announcement flooding. Adding a persistent text label (e.g., 'NITRO') above progress bars improves user intuition.
**Action:** Always include semantic ARIA roles for HUD components and ensure dynamic values are synchronized in their `update` methods.
