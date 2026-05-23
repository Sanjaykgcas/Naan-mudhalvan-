## 2025-05-23 - Accessibility in Fast-Paced 3D Game HUDs
**Learning:** Dynamic HUD elements like speedometers and nitro bars in 3D games are often inaccessible to screen readers because they update rapidly without proper ARIA roles. Using `role='status'` for text-based metrics and `role='progressbar'` for status bars ensures that assistive technology can perceive state changes.
**Action:** Always apply `aria-live='polite'` to key game metrics and ensure `aria-valuenow` is synchronized with the visual state of progress bars.
