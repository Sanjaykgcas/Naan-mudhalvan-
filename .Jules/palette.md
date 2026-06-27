## 2025-05-23 - HUD Accessibility and Visual Clarity
**Learning:** For high-frequency HUD elements like progress bars in a 3D game, synchronizing `aria-valuenow` with the visual state ensures that assistive technologies can accurately reflect the game state. Adding an explicit "NITRO" label also improves immediate comprehension for all users.
**Action:** Always map dynamic visual states to their corresponding ARIA attributes in `update` methods and use semantic labels for all metric displays.
