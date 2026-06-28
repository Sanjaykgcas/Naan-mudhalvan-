## 2025-06-28 - HUD Accessibility and Visual Clarity
**Learning:** For fast-paced 3D games, HUD elements like progress bars must map visual states to `aria-valuenow` and `role="progressbar"`. Adding a persistent text label (e.g., "NITRO") above the bar improves user intuition even if the bar's color changes based on thresholds.
**Action:** Always synchronize `aria-valuenow` in the HUD's `update` method and ensure visual labels accompany abstract indicators like bars.
