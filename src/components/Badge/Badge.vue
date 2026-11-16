<script setup lang="ts">
withDefaults(
	defineProps<{
		tone?: 'neutral' | 'accent' | 'navy' | 'success' | 'danger' | 'info'
		dot?: boolean
	}>(),
	{ tone: 'neutral' },
)
</script>

<template>
	<span class="badge" :class="`badge--${tone}`">
		<span v-if="dot" class="badge__dot" />
		<slot />
	</span>
</template>

<style scoped>
.badge {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	height: 22px;
	padding: 0 8px;
	border-radius: var(--radius-xs);
	background: var(--bg);
	color: var(--fg);
	font: 700 11px/1 var(--font-display);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	white-space: nowrap;
}
.badge--neutral { --bg: var(--surface-sunken); --fg: var(--text-muted); }
.badge--accent { --bg: var(--accent); --fg: var(--text-on-accent); }
.badge--navy { --bg: var(--surface-contrast); --fg: var(--text-on-contrast); }
.badge--success { --bg: var(--success-soft); --fg: var(--success-text); }
.badge--danger { --bg: var(--danger-soft); --fg: var(--danger-text); }
.badge--info { --bg: var(--info-soft); --fg: var(--info-text); }
.badge__dot {
	width: 6px;
	height: 6px;
	border-radius: 99px;
	background: currentColor;
}
</style>
