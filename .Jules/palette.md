# Palette Journal - Neon Velocity 3D

## 2025-05-23 - Game HUD Accessibility
**Learning:** High-frequency HUD elements like speedometers and nitro bars require specific ARIA attributes (`role="progressbar"`, `aria-label`) to be accessible, but should avoid `aria-live` regions to prevent overwhelming screen reader users with constant updates.
**Action:** Use `aria-valuenow` for progress bars and descriptive `aria-label` for numerical displays without making them live regions.
