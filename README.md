# Subjunctive Trigger Map

Static bilingual Spanish reference with 17 topics in six families. Serve the repository over HTTP with `npm start` and open http://localhost:4173/. Run `npm test` with Node 18 or later. No build or external runtime services.

- `src/content.js` holds the topic inventory, examples, preview phrases, and bundled PDF path.
- `src/guide.js` holds bilingual rules, example pairs, form analyses, related topics, expression groups, and curated search aliases. In examples, surround a construction with square brackets and one analyzed verb with asterisks. Use trusted editorial text only. Check grouped rows when modifying trigger order.
- `src/app.js` renders the map and quick reference, handles dialog state and presentation controls. Search is local and matches curated expressions, not arbitrary sentences.
- `docs/subjunctive-triggers-quick-reference.pdf` is the original downloadable reference. Update the PDF separately if its contents change.

Use #time for a topic, #sheet for the quick reference or #sheet/time for a topic opened from that view. Escape closes the dialog. Select a marked form for its analysis. Present expands the topic to the viewport, with progressive reveal and verb visibility controls. Only the language preference is saved locally.

Before release, verify both languages, accent-insensitive search, cross-links, keyboard focus, presentation, mobile layout and PDF download.
