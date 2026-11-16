<script setup lang="ts">
import Icon from '../Icon/Icon.vue'

defineProps<{
	label: string
	value: string | number
	suffix?: string
	icon?: string
	/** Signed change, e.g. `+3`; a leading `-` turns it red. */
	delta?: string
	inverse?: boolean
}>()
</script>

<template>
	<div class="stat" :class="{ 'stat--inverse': inverse }">
		<div class="stat__label">
			<Icon v-if="icon" :name="icon" :size="14" />
			{{ label }}
		</div>
		<div class="stat__row">
			<span class="stat__value">{{ value }}</span>
			<span v-if="suffix" class="stat__suffix">{{ suffix }}</span>
			<span v-if="delta" class="stat__delta" :class="{ 'stat__delta--down': delta.startsWith('-') }">{{ delta }}</span>
		</div>
	</div>
</template>

<style scoped>
.stat {
	display: flex;
	flex-direction: column;
	gap: 8px;
	padding: 16px;
	color: var(--text-strong);
	background: var(--surface-card);
	border: 1px solid var(--border-subtle);
	border-radius: var(--radius-lg);
}
.stat--inverse {
	color: var(--text-on-contrast);
	background: var(--surface-contrast);
	border: 0;
}
.stat__label {
	display: flex;
	align-items: center;
	gap: 6px;
	font: 700 11px/1 var(--font-display);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	color: var(--text-muted);
}
.stat--inverse .stat__label { color: var(--navy-400); }
.stat__row { display: flex; align-items: baseline; gap: 6px; }
.stat__value { font: var(--type-stat); }
.stat__suffix { font: 700 16px/1 var(--font-display); color: var(--accent); }
.stat__delta {
	margin-left: auto;
	font: 500 12px/1 var(--font-mono);
	color: var(--success-text);
}
.stat__delta--down { color: var(--danger-text); }
</style>
