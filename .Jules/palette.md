## 2026-06-20 - HUD Accessibility and Intuition
**Learning:** In fast-paced 3D games, HUD elements like progress bars (e.g., Nitro) benefit from persistent text labels and ARIA attributes (role="progressbar", aria-valuenow) to improve both visual intuition and screen reader support. Using role="region" on the HUD container helps assistive technologies identify it as a landmark.
**Action:** Always include semantic labels and ARIA state synchronization in game HUDs to ensure the UI is accessible and intuitive without requiring extra documentation.
