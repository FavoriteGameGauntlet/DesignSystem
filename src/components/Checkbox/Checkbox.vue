<script setup lang="ts">
import Icon from '../Icon/Icon.vue'

defineProps<{ label?: string; disabled?: boolean }>()

const checked = defineModel<boolean>({ default: false })
</script>

<template>
	<label class="checkbox" :class="{ 'checkbox--disabled': disabled }">
		<input v-model="checked" class="checkbox__native" type="checkbox" :disabled="disabled" />
		<span class="checkbox__box" :class="{ 'checkbox__box--on': checked }">
			<Icon v-if="checked" name="check" :size="14" />
		</span>
		{{ label }}
	</label>
</template>

<style scoped>
.checkbox {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	font: var(--type-body);
	color: var(--text-body);
	cursor: pointer;
}
.checkbox--disabled { opacity: 0.45; cursor: not-allowed; }
.checkbox__native { position: absolute; opacity: 0; width: 0; height: 0; }
.checkbox__box {
	flex: none;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 20px;
	height: 20px;
	color: var(--fgg-navy);
	background: var(--surface-card);
	border: var(--border-width-strong) solid var(--border-default);
	border-radius: var(--radius-xs);
	transition: background var(--dur-fast) var(--ease-out);
}
.checkbox__box--on { background: var(--accent); border-color: var(--accent); }
.checkbox__native:focus-visible + .checkbox__box { box-shadow: var(--shadow-focus); }
</style>
