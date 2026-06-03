## 2025-05-23 - HUD Accessibility and Intuition
**Learning:** High-frequency HUD elements like speedometers should have descriptive ARIA labels to provide context without using live regions that could cause announcement flooding. Visible labels for progress bars (like 'NITRO') improve immediate player intuition.
**Action:** Apply `role="region"` to the HUD container, `role="progressbar"` to metric bars with synchronized `aria-valuenow`, and ensure all icon-only or purely visual metrics have accessible text equivalents.
