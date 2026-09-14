# Subjunctive Trigger Map

Standalone Spanish subjunctive reference. No integration with Spanish Practice Center.

## Run locally

Serve this directory with `python3 -m http.server 4173`, then open http://localhost:4173. Native ES modules require HTTP, rather than opening index.html directly. No build step or runtime packages are needed. Any static host can serve the directory, including under a subpath.

## Structure

- `src/content.js`: all 17 trigger groups, six macro-groups, examples, optional patterns/notes, concise conditions, and future PDF URL.
- `src/app.js`: renders both views from the shared data; manages selection, focus, responsive dialog behavior, and view changes.
- `src/icons.js`: consistent decorative SVG icons.
- `src/styles.css`: responsive layout, pastel modules, desktop drawer, mobile sheet, focus states, reduced-motion styles.
- `tests/content.test.js`: content membership and shared-data contract checks. Run `node --test` (Node 18+).

## Interaction and accessibility

Buttons support keyboard activation and visible focus. Opening details focuses Close; Escape and Close restore focus to the triggering module. Desktop details are non-modal so the map remains navigable. At 760px and below, the sheet is modal, the background is inert, and focus stays inside. The overlay can also close the sheet. Layout adapts for desktop, tablet, and mobile; motion respects the system reduced-motion preference. Macro-group headings are never interactive.

## PDF placeholder

No PDF was created. `pdfUrl` is intentionally `null`. The Cheat Sheet shows a clearly labeled unavailable Download PDF action with `aria-disabled="true"`. Set `pdfUrl` to a reviewed PDF URL to enable the action. There is no PDF action in the main navigation.

## Content and design decisions

The written specification governs organization and grammar. Unlike the mockup, there are no connecting lines; Ojalá and the special structures have their own groups. All 17 groups appear exactly once across six macro-groups. The long map scrolls vertically rather than compressing all content into one screen. The initial map has no preselected group; a click opens details. Interface labels are English, with Spanish category names and examples, matching the requested hierarchy. The examples in the manner and interpretation groups deliberately include indicative contrasts.

The app uses system serif/sans-serif fonts, CSS transitions, and no external runtime dependencies or font requests. No quiz, search, progress, cards view, previous/next controls, illustrations, or marketing additions.
