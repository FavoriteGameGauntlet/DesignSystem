<script setup lang="ts">
defineProps<{
	selected?: boolean
	/** Pointer cursor and hover fill; listen to `click` on the tag itself. */
	interactive?: boolean
	/** Shows the × button; it emits `remove`. */
	removable?: boolean
}>()

const emit = defineEmits<{ remove: [] }>()
</script>

<template>
	<span class="tag" :class="{ 'tag--selected': selected, 'tag--interactive': interactive }">
		<slot />
		<span v-if="removable" class="tag__remove" role="button" aria-label="Remove" @click.stop="emit('remove')">×</span>
	</span>
</template>

<style scoped>
.tag {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	height: 30px;
	padding: 0 12px;
	font: 500 13px/1 var(--font-body);
	color: var(--text-body);
	background: var(--surface-card);
	border: var(--border-width) solid var(--border-default);
	border-radius: var(--radius-pill);
	transition: background var(--dur-fast) var(--ease-out);
}
.tag--interactive { cursor: pointer; }
.tag--interactive:not(.tag--selected):hover { background: var(--surface-sunken); }
.tag--selected {
	color: var(--text-on-contrast);
	background: var(--surface-contrast);
	border-color: var(--surface-contrast);
}
.tag__remove {
	cursor: pointer;
	opacity: 0.6;
	font-size: 15px;
	line-height: 1;
}
</style>
