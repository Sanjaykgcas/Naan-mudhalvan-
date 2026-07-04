## 2025-05-23 - [HUD Accessibility & Visual Clarity]
**Learning:** For fast-paced 3D games, accessibility attributes like `role="progressbar"` and `aria-label` for HUD elements are often overlooked but crucial for screen reader users to understand the game state. Adding a persistent text label (e.g., 'NITRO') next to visual-only bars also improves intuition for all users.
**Action:** Always sync `aria-valuenow` with the underlying game metric in the `update` loop of HUD components, and ensure numerical values have descriptive labels.
