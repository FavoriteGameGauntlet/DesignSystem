<script setup lang="ts">
import { computed } from 'vue'

const HEIGHT = { sm: 4, md: 8, lg: 12 }

const props = withDefaults(
	defineProps<{
		value?: number
		max?: number
		color?: string
		size?: 'sm' | 'md' | 'lg'
		label?: string
		showValue?: boolean
	}>(),
	{ value: 0, max: 100, color: 'var(--accent)', size: 'md' },
)

const pct = computed(() => Math.max(0, Math.min(100, (props.value / props.max) * 100)))
</script>

<template>
	<div class="progress">
		<div v-if="label || showValue" class="progress__head">
			<span>{{ label }}</span>
			<span v-if="showValue" class="progress__value">{{ Math.round(pct) }}%</span>
		</div>
		<div class="progress__track" :style="{ height: `${HEIGHT[size]}px` }">
			<div class="progress__fill" :style="{ width: `${pct}%`, background: color }" />
		</div>
	</div>
</template>

<style scoped>
.progress { display: flex; flex-direction: column; gap: 6px; }
.progress__head {
	display: flex;
	justify-content: space-between;
	font: 700 12px/1 var(--font-display);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	color: var(--text-muted);
}
.progress__value { font-family: var(--font-mono); letter-spacing: 0; color: var(--text-strong); }
.progress__track { border-radius: 99px; background: var(--surface-sunken); overflow: hidden; }
.progress__fill {
	height: 100%;
	border-radius: 99px;
	transition: width var(--dur-slow) var(--ease-out);
}
</style>
