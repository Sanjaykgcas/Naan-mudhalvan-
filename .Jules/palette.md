## 2025-05-21 - Accessible 3D Game HUD
**Learning:** In 3D games, HUD elements like speedometers should use `aria-live="polite"` or `role="status"` to ensure screen readers can announce changes. Progress bars should explicitly map visual state to `aria-valuenow`.
**Action:** Use semantic ARIA roles for dynamic HUD elements.
