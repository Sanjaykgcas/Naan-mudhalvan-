## 2025-05-23 - HUD Accessibility and Intuition Enhancement
**Learning:** For fast-paced 3D games, HUD elements like progress bars must map visual states to `aria-valuenow` and `role='progressbar'`. Adding a persistent text label (e.g., 'NITRO') improves visual intuition for what the bar represents.
**Action:** Use `role='region'` for HUD containers and ensure all dynamic bars have appropriate ARIA attributes synchronized in their update methods.
