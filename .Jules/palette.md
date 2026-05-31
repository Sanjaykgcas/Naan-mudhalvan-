## 2025-05-23 - HUD Accessibility and Intuition Enhancement
**Learning:** High-speed 3D game HUDs often lack semantic structure for screen readers, and progress bars without text labels can be less intuitive for users. Synchronizing ARIA attributes like `aria-valuenow` in real-time update loops ensures the accessibility state remains accurate.
**Action:** Always add ARIA roles (region, progressbar) and labels to HUD elements. Include a visible text label (e.g., 'NITRO') alongside progress bars to improve immediate recognition.
