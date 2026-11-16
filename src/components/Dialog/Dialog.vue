<script setup lang="ts">
import { computed } from 'vue'
import IconButton from '../IconButton/IconButton.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
	defineProps<{
		open?: boolean
		title?: string
		width?: number | string
		/** Renders the box in place, without the overlay (for docs and previews). */
		inline?: boolean
		/** Shows the × button; the × button, the overlay click and the box emit `close`. */
		closable?: boolean
	}>(),
	{ open: true, width: 480, closable: true },
)

const emit = defineEmits<{ close: [] }>()

const boxWidth = computed(() => (typeof props.width === 'number' ? `${props.width}px` : props.width))

function onOverlayClick() {
	if (!props.inline && props.closable) emit('close')
}
</script>

<template>
	<div v-if="open" :class="inline ? 'dialog-host' : 'dialog-overlay'" @click.self="onOverlayClick">
		<div v-bind="$attrs" class="dialog" role="dialog" aria-modal="true" :style="{ width: boxWidth }">
			<div class="dialog__head">
				<div class="dialog__title">{{ title }}</div>
				<IconButton v-if="closable" icon="x" label="Закрыть" size="sm" @click="emit('close')" />
			</div>
			<div class="dialog__body"><slot /></div>
			<div v-if="$slots.actions" class="dialog__actions"><slot name="actions" /></div>
		</div>
	</div>
</template>

<style scoped>
.dialog-host { display: contents; }
.dialog-overlay {
	position: fixed;
	inset: 0;
	z-index: 100;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24px;
	background: var(--surface-overlay);
	backdrop-filter: blur(4px);
}
.dialog {
	max-width: 100%;
	overflow: hidden;
	background: var(--surface-card);
	border: 1px solid var(--border-subtle);
	border-radius: var(--radius-xl);
	box-shadow: var(--shadow-3);
}
.dialog__head {
	display: flex;
	align-items: flex-start;
	gap: 12px;
	padding: 22px 22px 0 24px;
}
.dialog__title { flex: 1; font: var(--type-h3); color: var(--text-strong); }
.dialog__body { padding: 12px 24px 24px; font: var(--type-body); color: var(--text-body); }
.dialog__actions {
	display: flex;
	justify-content: flex-end;
	gap: 10px;
	padding: 16px 24px;
	background: var(--surface-sunken);
}
</style>
