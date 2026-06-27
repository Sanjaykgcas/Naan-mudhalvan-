## 2025-03-25 - HUD Accessibility in High-Speed 3D Games
**Learning:** For fast-paced HUDs, ARIA landmarks like `role="region"` and progress indicators (`role="progressbar"`) provide critical context for assistive technologies without the noise of live regions. A visual label like "NITRO" significantly aids cognitive accessibility by explicitly identifying bar-based metrics.
**Action:** Always wrap HUD overlays in a landmark region and ensure all visual bars have associated textual labels and ARIA value attributes synchronized in their update loops.
