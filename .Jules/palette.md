## 2025-05-26 - HUD Clarity and Accessibility
**Learning:** Fast-paced 3D game HUDs require a balance between visual clarity and screen reader usability. While persistent text labels (like 'NITRO') and progress bar ARIA attributes improve intuition, marking high-frequency updates (like a speedometer) as `aria-live='polite'` is disruptive because it triggers excessive announcements.
**Action:** Use `role='progressbar'` for metered values and provide clear text labels, but avoid `aria-live` on values that update multiple times per second.
