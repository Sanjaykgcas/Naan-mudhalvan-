## 2025-05-23 - HUD Accessibility and Intuition
**Learning:** In fast-paced 3D games, HUD elements like progress bars (e.g., Nitro) must map visual states to `aria-valuenow` and `role='progressbar'` for accessibility. Adding a persistent text label like 'NITRO' improves visual intuition significantly over an unlabeled bar.
**Action:** Always include semantic ARIA roles for game HUD elements and ensure dynamic values are synchronized with their ARIA attributes in the update loop.
