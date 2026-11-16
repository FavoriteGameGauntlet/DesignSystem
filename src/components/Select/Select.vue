<script setup lang="ts">
import { computed } from 'vue'
import Field from '../Field/Field.vue'
import Icon from '../Icon/Icon.vue'

// Native attributes go to the <select>.
defineOptions({ inheritAttrs: false })

const props = defineProps<{
	label?: string
	hint?: string
	error?: string
	options?: Array<string | { value: string; label: string }>
	placeholder?: string
}>()

const model = defineModel<string>()

const items = computed(() => (props.options ?? []).map((o) => (typeof o === 'string' ? { value: o, label: o } : o)))
</script>

<template>
	<Field :label="label" :hint="hint" :error="error">
		<span class="select">
			<select v-bind="$attrs" v-model="model" class="select__native" :class="{ 'select__native--error': error }">
				<option v-if="placeholder" value="">{{ placeholder }}</option>
				<option v-for="o in items" :key="o.value" :value="o.value">{{ o.label }}</option>
			</select>
			<Icon class="select__chevron" name="chevron-down" :size="18" color="var(--text-muted)" />
		</span>
	</Field>
</template>

<style scoped>
.select { position: relative; display: flex; }
.select__native {
	appearance: none;
	-webkit-appearance: none;
	width: 100%;
	height: 44px;
	padding: 0 40px 0 14px;
	font: var(--type-body);
	color: var(--text-strong);
	background: var(--surface-card);
	border: var(--border-width) solid var(--border-default);
	border-radius: var(--radius-sm);
	outline: 0;
	cursor: pointer;
}
.select__native:focus { border-color: var(--border-strong); box-shadow: var(--shadow-focus); }
.select__native--error, .select__native--error:focus { border-color: var(--danger); }
.select__chevron { position: absolute; right: 12px; top: 13px; pointer-events: none; }
</style>
