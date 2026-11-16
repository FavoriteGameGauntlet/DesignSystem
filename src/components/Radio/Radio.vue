<script setup lang="ts">
const props = defineProps<{ value: string; name?: string; label?: string; disabled?: boolean }>()

/** The value of the selected radio in the group. */
const selected = defineModel<string>()
</script>

<template>
	<label class="radio" :class="{ 'radio--disabled': disabled }">
		<input v-model="selected" class="radio__native" type="radio" :name="name" :value="props.value" :disabled="disabled" />
		<span class="radio__dot" :class="{ 'radio__dot--on': selected === props.value }">
			<span v-if="selected === props.value" class="radio__core" />
		</span>
		{{ label }}
	</label>
</template>

<style scoped>
.radio {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	font: var(--type-body);
	color: var(--text-body);
	cursor: pointer;
}
.radio--disabled { opacity: 0.45; cursor: not-allowed; }
.radio__native { position: absolute; opacity: 0; width: 0; height: 0; }
.radio__dot {
	flex: none;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 20px;
	height: 20px;
	background: var(--surface-card);
	border: var(--border-width-strong) solid var(--border-default);
	border-radius: 99px;
}
.radio__dot--on { border-color: var(--border-strong); }
.radio__core { width: 10px; height: 10px; border-radius: 99px; background: var(--accent); }
.radio__native:focus-visible + .radio__dot { box-shadow: var(--shadow-focus); }
</style>
