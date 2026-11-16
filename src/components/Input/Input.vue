<script setup lang="ts">
import Field from '../Field/Field.vue'
import Icon from '../Icon/Icon.vue'

// Native attributes (`placeholder`, `type`, …) go to the <input>.
defineOptions({ inheritAttrs: false })

defineProps<{
	label?: string
	hint?: string
	error?: string
	icon?: string
	disabled?: boolean
}>()

const model = defineModel<string | number>()
</script>

<template>
	<Field :label="label" :hint="hint" :error="error">
		<span class="input" :class="{ 'input--error': error, 'input--disabled': disabled }">
			<Icon v-if="icon" :name="icon" :size="18" />
			<input v-bind="$attrs" v-model="model" class="input__native" :disabled="disabled" />
		</span>
	</Field>
</template>

<style scoped>
.input {
	display: flex;
	align-items: center;
	gap: 8px;
	height: 44px;
	padding: 0 14px;
	color: var(--text-muted);
	background: var(--surface-card);
	border: var(--border-width) solid var(--border-default);
	border-radius: var(--radius-sm);
	transition: box-shadow var(--dur-fast) var(--ease-out);
}
.input:focus-within { border-color: var(--border-strong); box-shadow: var(--shadow-focus); }
.input--error, .input--error:focus-within { border-color: var(--danger); }
.input--disabled { background: var(--surface-sunken); }
.input__native {
	flex: 1;
	min-width: 0;
	border: 0;
	outline: 0;
	box-shadow: none;
	background: transparent;
	font: var(--type-body);
	color: var(--text-strong);
}
</style>
