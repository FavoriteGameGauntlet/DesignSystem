<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
	defineProps<{
		padding?: number | string
		interactive?: boolean
		/** `true` for the amber bar, or any CSS colour. */
		accent?: boolean | string
		elevated?: boolean
	}>(),
	{ padding: 20 },
)

const pad = computed(() => (typeof props.padding === 'number' ? `${props.padding}px` : props.padding))
</script>

<template>
	<div class="card" :class="{ 'card--interactive': interactive, 'card--elevated': elevated }" :style="{ padding: pad }">
		<span v-if="accent" class="card__accent" :style="{ background: accent === true ? 'var(--accent)' : accent }" />
		<slot />
	</div>
</template>

<style scoped>
.card {
	position: relative;
	overflow: hidden;
	background: var(--surface-card);
	border: 1px solid var(--border-subtle);
	border-radius: var(--radius-lg);
	box-shadow: var(--shadow-1);
	transition:
		box-shadow var(--dur-base) var(--ease-out),
		transform var(--dur-base) var(--ease-out);
}
.card--elevated { box-shadow: var(--shadow-2); }
.card--interactive { cursor: pointer; }
.card--interactive:hover { box-shadow: var(--shadow-2); transform: translateY(-2px); }
.card__accent {
	position: absolute;
	top: 0;
	left: 20px;
	width: 40px;
	height: 4px;
	border-radius: 0 0 3px 3px;
}
</style>
