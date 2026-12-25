// Sidebar destinations have distinct silhouettes even when the labels are hidden.
export const navigationGlyphs: Record<string, string> = {
	'nav-history':
		'<path d="M6 8v8M6 9c0 5.5 11.5 0 11.5 7v4M14 16.5l3.5 3.5 3.5-3.5M6 2l2.7 1.5v3L6 8 3.3 6.5v-3Z"/>' +
		'<path fill="currentColor" d="m6 16 2.7 1.5v3L6 22l-2.7-1.5v-3Z"/>',
	'nav-manual-change':
		'<path d="M2 21c4-5 8 2.5 14 0h5L9 9M16.5 16.5C17 8 12.5 4 3 2q.3 5 2.5 8H9m-1.5 3q3.5 3 9 3.5Z"/>' +
		'<path fill="currentColor" stroke="none" d="M16.5 16.5C17 8 12.5 4 3 2L9 9Z"/>',
}
