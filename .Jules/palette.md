## 2025-05-23 - Dynamic HUD Accessibility Synchronization
**Learning:** For fast-paced 3D games, HUD elements like progress bars must synchronize their visual state with ARIA attributes (like `aria-valuenow`) within the same update loop to ensure screen readers provide accurate real-time feedback. Clamping these values between `aria-valuemin` and `aria-valuemax` prevents invalid accessibility states during rapid transitions.
**Action:** Always clamp and stringify numerical values when updating `aria-valuenow` in high-frequency update methods (e.g., `HUD.update`).
