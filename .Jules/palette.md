## 2025-05-23 - HUD Accessibility and Intuition
**Learning:** For fast-paced 3D games, HUD elements like progress bars must map visual states to `aria-valuenow` and `role='progressbar'`. Adding persistent text labels (e.g., 'NITRO') above progress bars improves user intuition significantly. Avoid using `aria-live='polite'` for high-frequency metrics like speedometers to prevent screen reader announcement flooding.
**Action:** Always include semantic labels and ARIA roles for game HUD components and synchronize state changes with ARIA attributes.
