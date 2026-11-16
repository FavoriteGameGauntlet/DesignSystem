<script setup lang="ts">
import { computed } from 'vue'
import Icon from '../Icon/Icon.vue'

const TONES = {
	info: ['info', 'var(--info)'],
	success: ['check-circle-2', 'var(--success)'],
	danger: ['alert-triangle', 'var(--danger)'],
	capture: ['flag', 'var(--accent)'],
} as const

const props = withDefaults(
	defineProps<{
		tone?: keyof typeof TONES
		title?: string
		/** Shows the × button; it emits `close`. */
		closable?: boolean
	}>(),
	{ tone: 'info' },
)

const emit = defineEmits<{ close: [] }>()

const glyph = computed(() => TONES[props.tone])
</script>

<template>
	<div class="toast" role="status">
		<Icon class="toast__icon" :name="glyph[0]" :size="20" :color="glyph[1]" />
		<div class="toast__main">
			<div v-if="title" class="toast__title" :class="{ 'toast__title--gap': $slots.default }">{{ title }}</div>
			<div v-if="$slots.default" class="toast__text"><slot /></div>
		</div>
		<button v-if="closable" class="toast__close" aria-label="Закрыть" @click="emit('close')">
			<Icon name="x" :size="16" />
		</button>
	</div>
</template>

<style scoped>
.toast {
	display: flex;
	align-items: flex-start;
	gap: 12px;
	width: 360px;
	max-width: 100%;
	padding: 14px 14px 14px 16px;
	color: var(--text-on-floating);
	background: var(--surface-floating);
	border: 1px solid var(--border-floating);
	border-radius: var(--radius-md);
	box-shadow: var(--shadow-3);
}
.toast__icon { margin-top: 1px; }
.toast__main { flex: 1; min-width: 0; }
.toast__title { font: 700 14px/1.3 var(--font-display); }
.toast__title--gap { margin-bottom: 2px; }
.toast__text { font: var(--type-body-sm); color: var(--text-on-floating-muted); }
.toast__close {
	display: flex;
	padding: 2px;
	color: var(--navy-300);
	background: none;
	border: 0;
	cursor: pointer;
}
</style>
