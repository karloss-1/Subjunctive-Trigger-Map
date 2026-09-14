// One coherent stroke-based icon family. Decorative icons always accompany text.
const paths = {
 target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 9-9M16 3h5v5"/>',
 star: '<path d="m12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.3L5.8 21l1.2-6.5-5-5 7-1Z"/>',
 people: '<circle cx="12" cy="6" r="3"/><path d="M6 21v-3a6 6 0 0 1 12 0v3M4 5a3 3 0 0 0 0 6M20 5a3 3 0 0 1 0 6M2 20v-3a4 4 0 0 1 3-4m17 7v-3a4 4 0 0 0-3-4"/>',
 heart: '<path d="M20.6 4.6a5.4 5.4 0 0 0-7.6 0L12 5.7l-1.1-1.1a5.4 5.4 0 0 0-7.6 7.6L12 21l8.6-8.8a5.4 5.4 0 0 0 0-7.6Z"/>',
 thumb: '<path d="M8 10 12 2c3 0 3 3 2 7h5a2 2 0 0 1 2 2l-2 9H8ZM3 10h5v11H3Z"/>',
 cloud: '<path d="M5 17a5 5 0 0 1-1-9 6 6 0 0 1 11-3 6 6 0 1 1 2 12Z"/><circle cx="5" cy="22" r="1"/>',
 minus: '<circle cx="12" cy="12" r="9"/><path d="M7 12h10"/>',
 clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
 branches: '<path d="M12 22V2m-4 4 4-4 4 4M12 19c0-9-7-9-10-9m4-4-4 4 4 4m6 5c0-9 7-9 10-9m-4-4 4 4-4 4"/>',
 waves: '<path d="M2 8c5-9 13 9 20 0M2 16c5-9 13 9 20 0"/>',
 search: '<circle cx="14" cy="10" r="7"/><path d="m9 15-7 7m12-16v2"/>',
 award: '<circle cx="12" cy="8" r="6"/><path d="m8 13-2 9 6-3 6 3-2-9"/>',
 layers: '<path d="m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>',
 speech: '<path d="M21 11a9 9 0 0 1-9 9H3l1-5A9 9 0 1 1 21 11ZM8 8h8m-8 5h5"/>',
};
export function icon(name) { return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name] || paths.star}</svg>`; }
