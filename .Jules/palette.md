## 2025-05-23 - Game HUD Accessibility Synchronization
**Learning:** HUD components with dynamic values (speed, nitro) must have their corresponding ARIA attributes (e.g., aria-valuenow for progress bars, aria-label for labels) synchronized within their update methods to maintain accessibility state for screen readers. Using live regions for high-frequency updates like speedometers should be avoided to prevent announcement flooding; instead, static labels that can be queried are preferred.
**Action:** Always map visual state changes to ARIA attributes in the component's update/render cycle.
