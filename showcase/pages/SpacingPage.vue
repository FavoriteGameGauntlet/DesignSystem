<script setup lang="ts">
import { tokens } from '../tokens'
</script>

<template>
	<h1 class="title">Spacing</h1>
	<p class="lead">A 4px grid, soft radii, navy-tinted shadows and quick easing.</p>

	<section class="group">
		<h2 class="group__title">Spacing</h2>
		<div class="rows">
			<div v-for="t in tokens.spacing.tokens" :key="t.name" class="row">
				<div class="row__name">{{ t.name }}</div>
				<div class="row__value">{{ t.value }}</div>
				<div class="row__demo"><span class="bar" :style="{ width: t.value }" /></div>
				<div class="row__usage">{{ t.usage }}</div>
			</div>
		</div>
	</section>

	<section class="group">
		<h2 class="group__title">Radius</h2>
		<div class="cards">
			<article v-for="t in tokens.radius.tokens" :key="t.name" class="card">
				<div class="card__demo"><span class="box" :style="{ borderRadius: t.value }" /></div>
				<div class="card__name">{{ t.name }}</div>
				<div class="card__value">{{ t.value }}</div>
				<div class="card__usage">{{ t.usage }}</div>
			</article>
		</div>
	</section>

	<section class="group">
		<h2 class="group__title">Shadow</h2>
		<div class="cards">
			<article v-for="t in tokens.shadow.tokens" :key="t.name" class="card">
				<div class="card__demo"><span class="box box--plain" :style="{ boxShadow: t.value }" /></div>
				<div class="card__name">{{ t.name }}</div>
				<div class="card__usage">{{ t.usage }}</div>
			</article>
		</div>
	</section>

	<section v-for="g in [['Layout', tokens.layout.tokens], ['Timing', tokens.timing.tokens], ['Scale', tokens.scale.tokens]] as const" :key="g[0]" class="group">
		<h2 class="group__title">{{ g[0] }}</h2>
		<p v-if="g[0] === 'Scale'" class="lead">{{ tokens.scale.note }}</p>
		<div class="rows">
			<div v-for="t in g[1]" :key="t.name" class="row row--plain">
				<div class="row__name">{{ t.name }}</div>
				<div class="row__value row__value--wide">{{ t.value }}</div>
				<div class="row__usage">{{ t.usage }}</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
.title { margin: 0 0 var(--space-2); font: var(--type-h1); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.lead { margin: 0 0 var(--space-4); font: var(--type-body); color: var(--text-muted); }
.group { margin-bottom: var(--space-8); }
.group__title { margin: 0 0 var(--space-3); font: var(--type-h4); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.rows { background: var(--surface-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); }
.row { display: grid; grid-template-columns: 140px 90px 1fr 1.2fr; gap: var(--space-4); align-items: center; padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--border-subtle); }
.row--plain { grid-template-columns: 180px minmax(0, 1.6fr) 1.4fr; }
.row:last-child { border-bottom: 0; }
.row__name { font: var(--type-mono); color: var(--text-strong); }
.row__value { font: var(--type-mono); color: var(--text-muted); }
.row__value--wide { overflow-wrap: anywhere; }
.row__usage { font: var(--type-caption); color: var(--text-body); }
.bar { display: block; height: 12px; background: var(--accent); border-radius: var(--radius-xs); }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: var(--space-3); }
.card { padding: var(--space-4); background: var(--surface-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); }
.card__demo { display: flex; align-items: center; justify-content: center; height: 96px; margin-bottom: var(--space-3); background: var(--surface-sunken); border-radius: var(--radius-md); }
.box { width: 64px; height: 64px; background: var(--surface-contrast); }
.box--plain { background: var(--surface-card); border-radius: var(--radius-md); }
.card__name { font: var(--type-mono); color: var(--text-strong); }
.card__value { font: var(--type-caption); font-family: var(--font-mono); color: var(--text-muted); }
.card__usage { margin-top: var(--space-1); font: var(--type-caption); color: var(--text-body); }
</style>
