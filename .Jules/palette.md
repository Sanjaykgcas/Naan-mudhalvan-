## 2025-03-25 - HUD Accessibility in fast-paced 3D games
**Learning:** For fast-paced games, accessibility for HUD elements like speedometers and nitro bars should focus on semantic roles (e.g., `role='progressbar'`) and synchronized ARIA attributes (e.g., `aria-valuenow`). Avoid using `aria-live` on frequently changing values (like speed) to prevent screen reader "flooding", but ensure they have descriptive `aria-label`s for context.
**Action:** Always map visual progress states to `aria-valuenow` and ensure high-frequency metric elements have clear static labels.
