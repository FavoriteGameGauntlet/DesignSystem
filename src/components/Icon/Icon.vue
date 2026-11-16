<script setup lang="ts">
import { computed } from 'vue'
import { GLYPHS } from './glyphs'

// Any Lucide name that is not inlined in glyphs.ts loads from the CDN.
const CDN = 'https://unpkg.com/lucide-static@0.460.0/icons/'

const props = withDefaults(defineProps<{ name: string; size?: number; color?: string }>(), {
	size: 20,
	color: 'currentColor',
})

const mask = computed(() => {
	const glyph = GLYPHS[props.name]
	if (!glyph) return `url("${CDN}${props.name}.svg") center/contain no-repeat`
	const svg =
		'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
		glyph +
		'</svg>'
	return `url("data:image/svg+xml,${encodeURIComponent(svg)}") center/contain no-repeat`
})
</script>

<template>
	<span
		class="icon"
		aria-hidden="true"
		:style="{ width: `${size}px`, height: `${size}px`, background: color, '--icon-mask': mask }"
	/>
</template>

<style scoped>
.icon {
	display: inline-block;
	flex: none;
	-webkit-mask: var(--icon-mask);
	mask: var(--icon-mask);
}
</style>
