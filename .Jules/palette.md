## 2025-05-23 - HUD Accessibility and Intuition
**Learning:** For fast-paced 3D games, HUD elements like progress bars must map visual states to `aria-valuenow` and `role="progressbar"`. Adding a persistent text label (e.g., "NITRO") above progress bars improves user intuition and visual clarity, especially when the bar color changes based on thresholds.
**Action:** Always include semantic ARIA roles for HUD metrics and pair abstract visual indicators (like bars) with clear text labels to ensure accessibility and immediate clarity.
