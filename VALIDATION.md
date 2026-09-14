# Validation

- Content tests: 3 passed with Node's built-in test runner.
- Exactly 17 unique groups, assigned to the six specified macro-groups.
- Opened all 17 detail panels in the browser: correct titles, expanded states, and 2–3 examples each.
- Map, detail, and Cheat Sheet checked at widths 320, 390, 760, 834, 1024, 1440, and 1920 CSS pixels: no horizontal page overflow. Map modules had no internal horizontal overflow.
- Visually inspected desktop map/detail, tablet map, mobile map/detail, and mobile Cheat Sheet.
- Escape closes and restores focus to the originating group. Mobile Tab remains within the sheet; responsive ARIA modal state switches at 760px.
- Cheat Sheet has 17 rows and uses the same content source. PDF placeholder is labeled and unavailable.
- Browser console: no warnings or errors during the 17-panel interaction pass.
- No external runtime packages, no build step, no generated PDF, and no Spanish Practice Center integration.

Automated geometry checks and keyboard smoke tests are not a full screen-reader accessibility audit. Reduced-motion behavior is implemented with CSS and the close timing preference; a separate assistive-technology audit has not been performed.
