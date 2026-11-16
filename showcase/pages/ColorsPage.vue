<script setup lang="ts">
import { colorGroups, isThemed, resolveColor, themes } from '../tokens'
</script>

<template>
	<h1 class="title">Colors</h1>
	<p class="lead">Every colour in both themes. Themed tokens show the light and the dark value side by side.</p>

	<section v-for="g in colorGroups" :key="g.title" class="group">
		<h2 class="group__title">{{ g.title }}</h2>
		<div class="swatches">
			<article v-for="t in g.tokens" :key="t.name" class="swatch">
				<div class="swatch__chips">
					<div
						v-for="th in isThemed(t) ? themes : [themes[0]]"
						:key="th.id"
						class="swatch__chip"
						:class="{ 'swatch__chip--dark': th.id === 'dark' }"
					>
						<span class="swatch__fill" :style="{ background: resolveColor(t.name, th.id) }" />
					</div>
				</div>
				<div class="swatch__name">{{ t.name }}</div>
				<div v-for="th in isThemed(t) ? themes : [themes[0]]" :key="th.id" class="swatch__value">
					<span v-if="isThemed(t)" class="swatch__theme">{{ th.name }}</span>{{ resolveColor(t.name, th.id) }}
				</div>
				<div v-if="t.usage" class="swatch__usage">{{ t.usage }}</div>
			</article>
		</div>
	</section>
</template>

<style scoped>
.title { margin: 0 0 var(--space-2); font: var(--type-h1); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.lead { margin: 0 0 var(--space-6); font: var(--type-body); color: var(--text-muted); }
.group { margin-bottom: var(--space-8); }
.group__title { margin: 0 0 var(--space-3); font: var(--type-h4); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: var(--space-3); }
.swatch { overflow: hidden; background: var(--surface-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding-bottom: var(--space-3); }
.swatch__chips { display: flex; height: 72px; }
.swatch__chip {
	flex: 1;
	background-color: #fff;
	background-image: repeating-conic-gradient(#d9d6e6 0 25%, transparent 0 50%);
	background-size: 12px 12px;
}
.swatch__chip--dark { background-color: #1b1740; background-image: repeating-conic-gradient(#322b5e 0 25%, transparent 0 50%); }
.swatch__fill { display: block; width: 100%; height: 100%; }
.swatch__name, .swatch__value, .swatch__usage { padding: 0 var(--space-3); }
.swatch__name { margin-top: var(--space-3); font: var(--type-mono); color: var(--text-strong); }
.swatch__value { font: var(--type-caption); font-family: var(--font-mono); color: var(--text-muted); }
.swatch__theme { margin-right: var(--space-2); color: var(--text-subtle); }
.swatch__usage { margin-top: var(--space-2); font: var(--type-caption); color: var(--text-body); }
</style>
