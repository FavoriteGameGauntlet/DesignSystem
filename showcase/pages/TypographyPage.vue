<script setup lang="ts">
import { tokens } from '../tokens'

const SAMPLE: Record<string, string> = {
	display: 'Захвати карту',
	mono: '12 / 37 · 24 ч · #A3F9',
}

const css = (family: string, s: (typeof tokens.type.groups)[number]['styles'][number]) => ({
	fontFamily: tokens.type.families[family],
	fontSize: s.fontSize,
	fontWeight: s.fontWeight,
	lineHeight: s.lineHeight,
})
</script>

<template>
	<h1 class="title">Typography</h1>
	<p class="lead">Exo 2 for display, Onest for text, JetBrains Mono for figures. Self-hosted, Latin and Cyrillic.</p>

	<section class="group">
		<h2 class="group__title">Families</h2>
		<div class="families">
			<article v-for="(stack, key) in tokens.type.families" :key="key" class="family">
				<div class="family__label">{{ key }}</div>
				<div class="family__specimen" :style="{ fontFamily: stack }">Аа Bb Яя 0123</div>
				<div class="family__stack">{{ stack }}</div>
			</article>
		</div>
	</section>

	<section v-for="g in tokens.type.groups" :key="g.name" class="group">
		<h2 class="group__title">{{ g.name }}</h2>
		<div class="styles">
			<div v-for="s in g.styles" :key="s.name" class="style">
				<div class="style__meta">
					<div class="style__name">{{ s.name }}</div>
					<div class="style__spec">{{ s.fontSize }} · {{ s.fontWeight }} · {{ s.lineHeight }}</div>
					<div v-if="s.usage" class="style__usage">{{ s.usage }}</div>
				</div>
				<div class="style__sample" :class="{ 'style__sample--upper': g.family === 'display' && s.name !== 'stat' }" :style="css(g.family, s)">
					{{ SAMPLE[g.family] ?? 'Когда отметишь игру пройденной, получишь очки захвата' }}
				</div>
			</div>
		</div>
	</section>

	<section class="group">
		<h2 class="group__title">Fonts</h2>
		<table class="table">
			<tr v-for="f in tokens.type.fonts" :key="f.file">
				<td>{{ f.family }}</td>
				<td>{{ f.style }}</td>
				<td>{{ f.weight }}</td>
				<td class="mono">{{ f.file }}</td>
			</tr>
		</table>
	</section>
</template>

<style scoped>
.title { margin: 0 0 var(--space-2); font: var(--type-h1); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.lead { margin: 0 0 var(--space-6); font: var(--type-body); color: var(--text-muted); }
.group { margin-bottom: var(--space-8); }
.group__title { margin: 0 0 var(--space-3); font: var(--type-h4); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.families { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: var(--space-3); }
.family { padding: var(--space-4); background: var(--surface-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); }
.family__label { font: var(--type-label); letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--text-muted); }
.family__specimen { margin: var(--space-3) 0; font-size: 36px; font-weight: 700; color: var(--text-strong); }
.family__stack { font: var(--type-caption); font-family: var(--font-mono); color: var(--text-subtle); }
.styles { background: var(--surface-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); }
.style { display: grid; grid-template-columns: 200px 1fr; gap: var(--space-4); align-items: center; padding: var(--space-4); border-bottom: 1px solid var(--border-subtle); }
.style:last-child { border-bottom: 0; }
.style__name { font: var(--type-mono); color: var(--text-strong); }
.style__spec { font: var(--type-caption); font-family: var(--font-mono); color: var(--text-muted); }
.style__usage { margin-top: var(--space-1); font: var(--type-caption); color: var(--text-body); }
.style__sample { color: var(--text-strong); overflow-wrap: anywhere; }
.style__sample--upper { text-transform: uppercase; letter-spacing: var(--tracking-display); }
.table { width: 100%; border-collapse: collapse; font: var(--type-body-sm); }
.table td { padding: var(--space-2) var(--space-3); border-bottom: 1px solid var(--border-subtle); }
.mono { font-family: var(--font-mono); color: var(--text-muted); }
</style>
