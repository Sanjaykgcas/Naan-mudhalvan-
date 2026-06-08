## 2025-05-15 - HUD Accessibility and Intuition
**Learning:** For accessibility in fast-paced 3D games, HUD elements like progress bars must map visual states to `aria-valuenow` and `role='progressbar'`. Avoid using `aria-live='polite'` or `role='status'` for high-frequency metrics like speedometers to prevent screen reader announcement flooding.
**Action:** Always sync `aria-valuenow` in the `update` loop of progress-based HUD elements, and use descriptive `aria-label`s instead of live regions for frequently changing values.
