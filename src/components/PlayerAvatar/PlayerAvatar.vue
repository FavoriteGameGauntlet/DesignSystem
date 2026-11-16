<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
	defineProps<{ name?: string; color?: string; size?: number; src?: string; ring?: boolean }>(),
	{ name: '', color: 'var(--player-1)', size: 40 },
)

const initials = computed(() =>
	props.name
		.split(/\s+/)
		.map((w) => w[0])
		.join('')
		.slice(0, 2)
		.toUpperCase(),
)
</script>

<template>
	<span class="avatar" :title="name" :style="{ width: `${size}px`, height: `${size * 1.1}px` }">
		<span v-if="ring" class="avatar__ring" :style="{ background: color }" />
		<span class="avatar__bg" :style="{ background: ring ? 'var(--surface-card)' : color }" />
		<span
			class="avatar__face"
			:style="{
				inset: ring ? '3px' : '0',
				background: src ? `center/cover url(${src})` : color,
				fontSize: `${Math.round(size * 0.36)}px`,
			}"
			>{{ src ? '' : initials }}</span
		>
	</span>
</template>

<style scoped>
.avatar { position: relative; display: inline-flex; flex: none; }
.avatar__ring, .avatar__bg, .avatar__face { position: absolute; clip-path: var(--hex-clip); }
.avatar__ring { inset: -3px; }
.avatar__bg { inset: 0; }
.avatar__face {
	display: flex;
	align-items: center;
	justify-content: center;
	font-family: var(--font-display);
	font-weight: 800;
	line-height: 1;
	color: var(--fgg-navy);
}
</style>
