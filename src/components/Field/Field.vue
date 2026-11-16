<script setup lang="ts">
// Label, control slot and hint/error line shared by Input and Select. Not exported.
defineProps<{ label?: string; hint?: string; error?: string }>()
</script>

<template>
	<label class="field">
		<span v-if="label" class="field__label">{{ label }}</span>
		<slot />
		<span v-if="error || hint" class="field__note" :class="{ 'field__note--error': error }">{{ error || hint }}</span>
	</label>
</template>

<style scoped>
.field { display: flex; flex-direction: column; gap: 6px; font: var(--type-body-sm); }
.field__label {
	font: 700 12px/1 var(--font-display);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	color: var(--text-muted);
}
.field__note { font: var(--type-caption); color: var(--text-subtle); }
.field__note--error { color: var(--danger-text); }
</style>
