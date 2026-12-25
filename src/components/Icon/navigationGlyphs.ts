// Sidebar destinations have distinct silhouettes even when the labels are hidden.
export const navigationGlyphs: Record<string, string> = {
	'nav-history':
		'<path d="M5 17V6a3 3 0 0 1 3-3h11a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3H5a3 3 0 0 1-3-3v-1h14M19 3a3 3 0 0 1 3 3v1h-6M19 21a3 3 0 0 0 3-3v-1h-6M8.5 8h4m-4 4h2"/>' +
		'<path fill="currentColor" stroke="none" d="M2 17h14q0 4 3 4H5a3 3 0 0 1-3-3Z"/>',
	'nav-manual-change':
		'<path d="M3 21 15 9M6 18C6 9 10 4 21 2c0 3.5-.8 7-2.5 9.5H15m1.5 3C14 17 10.5 18 6 18ZM12 21h9"/>' +
		'<path fill="currentColor" stroke="none" d="M6 18C6 9 10 4 21 2L15 9Z"/>',
}
