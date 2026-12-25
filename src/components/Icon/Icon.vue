<script setup lang="ts">
import { computed } from 'vue'
import { GLYPHS, iconSvg } from './glyphs'
import { navigationGlyphs } from './navigationGlyphs'
import { triggerGlyphs } from './triggerGlyphs'

// Any other Lucide name loads from the CDN.
const CDN = 'https://unpkg.com/lucide-static@0.460.0/icons/'

const props = withDefaults(defineProps<{ name: string; size?: number; color?: string }>(), {
	size: 20,
	color: 'currentColor',
})

const mask = computed(() => {
	const glyph = navigationGlyphs[props.name] ?? triggerGlyphs[props.name] ?? GLYPHS[props.name]
	if (!glyph) return `url("${CDN}${props.name}.svg") center/contain no-repeat`
	return `url("data:image/svg+xml,${encodeURIComponent(iconSvg(glyph))}") center/contain no-repeat`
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
