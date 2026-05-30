## 2025-05-23 - [HUD Accessibility Enhancement]
**Learning:** For fast-paced 3D games, HUD elements like progress bars must map visual states to `aria-valuenow` and `role='progressbar'` to ensure accessibility without overwhelming the user. Adding persistent text labels (e.g., 'NITRO') above progress bars improves visual clarity and intuition.
**Action:** Always include ARIA roles and labels for game HUD elements and ensure inline CSS uses kebab-case for reliable styling.
