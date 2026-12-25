// Trigger marks occupy the same open corner on each resource silhouette.
const add = 'M14 17h8m-4-4v8'
const remove = 'M15 14l6 6m0-6-6 6'
const transfer = 'M14 17h8m-4-4 4 4-4 4'
const change = 'M15 14h6m-3-3v6m-3 4h6'
const use = 'M14 14l8 2.5-3.5 1.5-1.5 4Z'
const box = 'M2 7l8-4 8 4-8 4zM2 7v9l8 5V11m8-4v3'
const gem = 'M10 21 2 9l4-6h8l4 6-1 1.5M2 9h16M8 9l2-6 2 6'
const cell = 'M7 2h4M10 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1M7 17h2M7 13h2'
const ticket = 'M10 19H4a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2M9 5v1.5m0 4v3m0 4V19'
const spark = 'M8.5 3c-1 5-2 7-6.5 8.5 4.5 1.5 5.5 3.5 6.5 9 1-5.5 2-7.5 6.5-9C10.5 10 9.5 8 8.5 3ZM16 5h5m-2.5-2.5v5'
const point = 'M14 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM8 10v4'
const screen = 'M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM12 17v4m-5 0h10'
const stopwatch = 'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM9 2h6m-3 0v4m6 2 2-2'

const path = (shape: string, mark = '') => `<path d="${shape}${mark}"/>`

export const triggerGlyphs: Record<string, string> = {
	'trigger-event': path('M2 13h4l3-9 5 16 3-10 2 3h3'),
	'trigger-group': path('M3 12h5m5-7h-3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3M14 2h7v6h-7zM14 16h7v6h-7z'),
	'trigger-skip': path('M2 17h2q2 0 2-2v-4a5 5 0 0 1 10 0v4q0 2 2 2h4m-3-3 3 3-3 3M11 14v6'),

	'trigger-point-changed': path(point, 'M19 4v16m-3-13 3-3 3 3m-6 10 3 3 3-3'),
	'trigger-point-increased': path(point, 'M19 4v16M16 7l3-3 3 3'),
	'trigger-point-decreased': path(point, 'M19 20V4m-3 13 3 3 3-3'),

	'trigger-game-started': path(screen) + '<path fill="currentColor" d="M10 7v6l5-3z"/>',
	'trigger-game-time-changed': path('M8 17H4q-2 0-2-2V5q0-2 2-2h16q2 0 2 2v2M8 17v4H5m3 0h1.5M22 16a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0ZM16.5 13.5v3l2 1'),
	'trigger-game-ended': path(screen) + '<rect x="9" y="7" width="6" height="6" rx=".7" fill="currentColor" stroke="none"/>',

	'trigger-timer-created': path(stopwatch, 'M9 14h6m-3-3v6'),
	'trigger-timer-ended': path(stopwatch, 'M8.5 14l2.5 2.5 4.5-5'),

	'trigger-item-added': path(box, add),
	'trigger-item-uses-changed': path(box, use),
	'trigger-item-removed': path(box, remove),
	'trigger-item-transferred': path(box, transfer),
	'trigger-item-limit-reached': path(box, 'M15 14l6 6m-7-3a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z'),

	'trigger-perk-added': path(gem, add),
	'trigger-perk-charge-added': path(cell, add),
	'trigger-perk-charge-completed': path(cell, 'M13 17l3 3 6-7'),
	'trigger-perk-charges-reset': path(cell, 'M13 11v4h4m-4 0 2-2a4 4 0 1 1 0 6'),
	'trigger-perk-use-granted': path(ticket, add),
	'trigger-perk-used': path(gem, use),
	'trigger-perk-uses-renewed': path(ticket, 'M22 13v4h-4m4 0-2-2a4 4 0 1 0 0 6'),
	'trigger-perk-uses-changed': path(ticket, change),
	'trigger-perk-charges-changed': path(cell, change),
	'trigger-perk-removed': path(gem, remove),
	'trigger-perk-transferred': path(gem, transfer),

	'trigger-effect-added': path(spark, add),
	'trigger-effect-removed': path(spark, remove),
	'trigger-effect-transferred': path(spark, transfer),

	'trigger-exchange-used': path('M3 11a9 9 0 0 1 15-6l2 2m0-5v5h-5m6 6a9 9 0 0 1-15 6l-2-2m0 5v-5h5m3-8 3 3-3 3-3-3z'),
	'trigger-wheel-row-applied': path('M11 21a9 9 0 1 1 10-10M12 3v9l-8 4m8-4L4 8m8 4 7.8-4.5M12 12l-1 9M15 18l2.5 2.5L22 15'),
	'trigger-manual-granted': path('M9 12V4a2 2 0 0 1 4 0v6m0-2a2 2 0 0 1 4 0v3m0-1a2 2 0 0 1 4 0v5a7 7 0 0 1-7 7h-1c-3 0-4-1-6-3l-4-5c-1.5-2 .5-4 2.5-3L9 14'),
	'trigger-reward-granted': path('M10 21H5V11M3 7h18v4H3zM12 7c-1-7-9-6-6 0m6 0c1-7 9-6 6 0M12 7v9m3 2 2.5 2.5L22 15'),
}
