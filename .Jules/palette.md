## 2025-05-23 - Enhancing HUD Intuition and Accessibility

**Learning:** Adding a persistent text label (e.g., 'NITRO') above progress bars in game HUDs significantly improves visual clarity and user intuition, especially in high-speed 3D environments where bars alone might be ambiguous. Furthermore, synchronizing ARIA attributes like `aria-valuenow` for these dynamic elements ensures the game state is accessible to assistive technologies without causing announcement flooding.

**Action:** Always include descriptive text labels for graphical meters and ensure `role="progressbar"` with appropriate ARIA attributes are updated in the UI's synchronization loop.
