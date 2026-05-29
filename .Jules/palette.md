## 2026-05-29 - [HUD Accessibility]
**Learning:** Adding a persistent text label (e.g., 'NITRO') above progress bars in game HUDs improves user intuition and visual clarity, especially when the bar color changes state (e.g., from cyan to pink).
**Action:** Always pair visual progress indicators with semantic labels and ARIA attributes (`role='progressbar'`, `aria-valuenow`) to ensure both visual clarity and screen reader accessibility.
