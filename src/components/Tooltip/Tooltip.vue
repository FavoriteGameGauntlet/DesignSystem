<script setup lang="ts">
import { ref } from 'vue'

withDefaults(defineProps<{ content: string; placement?: 'top' | 'bottom' }>(), { placement: 'top' })

const open = ref(false)
</script>

<template>
	<span
		class="tooltip"
		@mouseenter="open = true"
		@mouseleave="open = false"
		@focusin="open = true"
		@focusout="open = false"
	>
		<slot />
		<span v-if="open" class="tooltip__bubble" :class="`tooltip__bubble--${placement}`" role="tooltip">{{ content }}</span>
	</span>
</template>

<style scoped>
.tooltip { position: relative; display: inline-flex; }
.tooltip__bubble {
	position: absolute;
	left: 50%;
	transform: translateX(-50%);
	z-index: 50;
	padding: 6px 10px;
	font: 500 12px/1.3 var(--font-body);
	white-space: nowrap;
	color: var(--text-on-floating);
	background: var(--surface-floating);
	border: 1px solid var(--border-floating);
	border-radius: var(--radius-sm);
	box-shadow: var(--shadow-2);
	pointer-events: none;
}
.tooltip__bubble--top { bottom: 100%; margin-bottom: 8px; }
.tooltip__bubble--bottom { top: 100%; margin-top: 8px; }
</style>
