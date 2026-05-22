## 2025-05-22 - HUD Accessibility in Fast-Paced Games
**Learning:** In 3D games with fast-paced gameplay, dynamic HUD elements like speedometers and resource bars (e.g., Nitro) are often overlooked for accessibility. Using `role="status"` with `aria-live="polite"` ensures screen readers can announce speed updates without being intrusive, and `role="progressbar"` with standard ARIA attributes makes resource management inclusive.
**Action:** Always include semantic ARIA roles and live regions for real-time HUD elements to ensure accessibility for vision-impaired users.
