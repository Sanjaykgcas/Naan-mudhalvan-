# Palette UX Journal

## 2025-05-23 - High-Frequency HUD Accessibility Pattern
**Learning:** For fast-paced 3D games, mapping visual HUD states (like speed and nitro) to ARIA landmarks and progressbar attributes is essential for accessibility. Using `aria-valuenow` synchronized in the animation frame/update loop provides a standard way for assistive technologies to query state without the verbal flooding caused by `aria-live` regions.
**Action:** Use `role="region"` for HUD containers and `role="progressbar"` with synchronized `aria-valuenow` for dynamic bars. Avoid `aria-live` for frequently changing numerical values.
