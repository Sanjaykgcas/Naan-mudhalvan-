## 2025-05-23 - HUD Accessibility in 3D Games
**Learning:** High-frequency HUD elements like speedometers should use descriptive `aria-label`s rather than `aria-live` regions to avoid overwhelming screen reader users. Visual progress bars (like Nitro) must map their state to `role="progressbar"` and `aria-valuenow` to be accessible.
**Action:** Always implement `role="region"` for HUD containers and ensure dynamic values synchronize with their corresponding ARIA attributes within `update` methods.
