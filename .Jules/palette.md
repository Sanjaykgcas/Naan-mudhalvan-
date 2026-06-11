## 2026-06-11 - HUD Accessibility and Visual Clarity
**Learning:** For numerical HUD elements like speedometers, adding a descriptive 'aria-label' (e.g., 'Current Speed') provides context to screen readers while avoiding live regions that may cause announcement flooding. For progress bars, using 'role="progressbar"' with 'aria-valuenow' ensures assistive technologies can correctly interpret dynamic game stats like nitro levels.
**Action:** Always include semantic roles and labels for HUD components, and ensure dynamic values are reflected in ARIA attributes during 'update' cycles.
