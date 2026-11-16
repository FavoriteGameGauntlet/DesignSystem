<script setup lang="ts">
withDefaults(
	defineProps<{
		color?: string
		size?: number
		label?: string
		selected?: boolean
		contested?: boolean
		/** Pointer cursor and hover scale; listen to `click` on the tile itself. */
		interactive?: boolean
	}>(),
	{ size: 56 },
)
</script>

<template>
	<span
		class="hex"
		:class="{ 'hex--interactive': interactive }"
		:style="{ width: `${size}px`, height: `${size * 1.1547}px` }"
	>
		<span class="hex__outline" :style="{ background: selected ? 'var(--border-strong)' : 'transparent' }" />
		<span
			class="hex__face"
			:class="{ 'hex__face--contested': contested }"
			:style="{
				inset: selected ? '3px' : '0',
				background: color || 'var(--territory-neutral)',
				fontSize: `${Math.round(size * 0.24)}px`,
			}"
			>{{ label }}</span
		>
	</span>
</template>

<style scoped>
.hex {
	position: relative;
	display: inline-flex;
	flex: none;
	transition: transform var(--dur-base) var(--ease-snap);
}
.hex--interactive { cursor: pointer; }
.hex--interactive:hover { transform: scale(1.06); }
.hex__outline, .hex__face { position: absolute; clip-path: var(--hex-clip); }
.hex__outline { inset: 0; }
.hex__face {
	display: flex;
	align-items: center;
	justify-content: center;
	font-family: var(--font-display);
	font-weight: 800;
	line-height: 1;
	color: var(--fgg-navy);
}
.hex--interactive:hover .hex__face { filter: brightness(1.08); }
.hex__face--contested {
	background-image: repeating-linear-gradient(135deg, rgba(27, 23, 64, 0.22) 0 4px, transparent 4px 9px);
}
</style>
