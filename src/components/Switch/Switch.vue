<script setup lang="ts">
defineProps<{ label?: string; disabled?: boolean }>()

const checked = defineModel<boolean>({ default: false })
</script>

<template>
	<label class="switch" :class="{ 'switch--disabled': disabled }">
		<button
			class="switch__track"
			:class="{ 'switch__track--on': checked }"
			type="button"
			role="switch"
			:aria-checked="checked"
			:disabled="disabled"
			@click="checked = !checked"
		>
			<span class="switch__thumb" :class="{ 'switch__thumb--on': checked }" />
		</button>
		{{ label }}
	</label>
</template>

<style scoped>
.switch {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	font: var(--type-body);
	color: var(--text-body);
	cursor: pointer;
}
.switch--disabled { opacity: 0.45; cursor: not-allowed; }
.switch__track {
	position: relative;
	width: 40px;
	height: 24px;
	padding: 0;
	border: 0;
	border-radius: 99px;
	background: var(--border-default);
	cursor: inherit;
	transition: background var(--dur-base) var(--ease-out);
}
.switch__track--on { background: var(--accent); }
.switch__thumb {
	position: absolute;
	top: 3px;
	left: 3px;
	width: 18px;
	height: 18px;
	border-radius: 99px;
	background: #fff;
	box-shadow: var(--shadow-1);
	transition: left var(--dur-base) var(--ease-snap);
}
.switch__thumb--on { left: 19px; background: var(--fgg-navy); }
</style>
