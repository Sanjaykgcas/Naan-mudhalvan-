## 2025-05-23 - Game HUD Accessibility Synchronization
**Learning:** In fast-paced 3D games, HUD elements like progress bars (e.g., Nitro) must synchronize visual state with ARIA attributes (`aria-valuenow`) to remain accessible. However, high-frequency metrics like speedometers should use descriptive `aria-label`s instead of live regions to avoid overwhelming screen reader users with constant announcements.
**Action:** Always implement `role="progressbar"` and sync `aria-valuenow` within the `update` loop for resource bars, and ensure containers have identifiable roles like `region`.
