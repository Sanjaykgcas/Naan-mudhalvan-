## 2025-05-23 - HUD Accessibility and Labeling

**Learning:** HUD components with dynamic values must have their corresponding ARIA attributes (e.g., `aria-valuenow` for progress bars) synchronized within their `update` methods to maintain accessibility state. Adding a persistent text label (e.g., 'NITRO') above progress bars improves user intuition and visual clarity.

**Action:** Ensure all numerical or progress-based HUD elements are wrapped in a region with a descriptive label and use appropriate ARIA roles and attributes that are updated in real-time.
