<script setup lang="ts">
import Section from '../Section.vue'
import { themes } from '../tokens'
import illustrationDoc from '../../assets/illustrations/README.md?raw'
import catalogHeader from '../../assets/illustrations/catalog-header.svg?no-inline'
import exchangesHeader from '../../assets/illustrations/exchanges-header.svg?no-inline'
import historyHeader from '../../assets/illustrations/history-header.svg?no-inline'
import resourcesHeader from '../../assets/illustrations/resources-header.svg?no-inline'

const logo = (name: string) => new URL(`../../assets/logo/${name}.svg`, import.meta.url).href
const logoDoc = import.meta.glob<string>('../../assets/logo/README.md', { query: '?raw', import: 'default', eager: true })['../../assets/logo/README.md']

const hexRow1 = ['--player-1', '--player-2', '--territory-neutral', '--player-1', '--player-3', '--territory-neutral']
const hexRow2 = ['--player-2', '--player-4', '--player-1', '--territory-neutral', '--player-3', '--player-4']

const illustrations = [
	{ label: 'История', href: `${historyHeader}#history-header` },
	{ label: 'Каталог', href: `${catalogHeader}#catalog-header` },
	{ label: 'Ресурсы', href: `${resourcesHeader}#resources-header` },
	{ label: 'Обмены', href: `${exchangesHeader}#exchanges-header` },
]
</script>

<template>
	<h1 class="title">Brand</h1>
	<p class="lead">The symbol, logo lockups, hexagon motif and page header illustrations.</p>

	<div class="stack">
		<Section title="Logo" subtitle="Lockups and symbol variants" :doc="logoDoc">
			<div class="logos">
				<div class="logos__cell"><img :src="logo('fgg-horizontal')" alt="Horizontal logo" /></div>
				<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-horizontal-on-dark')" alt="Horizontal logo on dark" /></div>
				<div class="logos__cell"><img :src="logo('fgg-stacked')" alt="Stacked logo" /></div>
				<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-wordmark-on-dark')" alt="Wordmark on dark" /></div>
			</div>
			<div class="symbols">
				<div class="logos__cell"><img :src="logo('fgg-symbol')" alt="Symbol" /></div>
				<div class="logos__cell"><img :src="logo('fgg-symbol-mono')" alt="Symbol, mono" /></div>
				<div class="logos__cell"><img :src="logo('fgg-symbol-black')" alt="Symbol, black" /></div>
				<div class="logos__cell"><img :src="logo('fgg-symbol-small')" alt="Symbol, small sizes" /></div>
				<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-symbol-on-dark')" alt="Symbol on dark" /></div>
				<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-symbol-small-on-dark')" alt="Symbol, small sizes on dark" /></div>
				<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-symbol-white')" alt="Symbol, white" /></div>
			</div>
		</Section>

		<Section title="HexMotif" subtitle="Pointy-top hexagon from the symbol = territory tile">
			<div class="hexmotif">
				<img :src="logo('fgg-symbol')" alt="Favorite Game Gauntlet symbol" width="120" />
				<div class="hexmotif__grid">
					<span v-for="(c, i) in hexRow1" :key="`a${i}`" class="hexmotif__tile" :style="{ background: `var(${c})` }" />
					<span v-for="(c, i) in hexRow2" :key="`b${i}`" class="hexmotif__tile hexmotif__tile--r2" :style="{ background: `var(${c})` }" />
				</div>
				<p class="hexmotif__note">Clip with <code>--hex-clip</code>. The amber bar of the G is the accent stroke for progress and active states.</p>
			</div>
		</Section>

		<Section title="Page header illustrations" :doc="illustrationDoc">
			<table class="illustrations" aria-label="Page header illustrations in both themes">
				<thead>
					<tr>
						<th class="illustrations__page" scope="col">Page</th>
						<th v-for="theme in themes" :key="theme.id" class="illustrations__theme" scope="col">{{ theme.name }}</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="illustration in illustrations" :key="illustration.href">
						<th scope="row">{{ illustration.label }}</th>
						<td v-for="theme in themes" :key="theme.id" class="illustrations__sample" :data-theme="theme.id">
							<svg width="216" height="70" viewBox="0 0 216 70" fill="none" aria-hidden="true">
								<use :href="illustration.href" />
							</svg>
						</td>
					</tr>
				</tbody>
			</table>
		</Section>
	</div>
</template>

<style scoped>
.title { margin: 0 0 var(--space-2); font: var(--type-h1); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.lead { margin: 0 0 var(--space-6); font: var(--type-body); color: var(--text-muted); }
.stack { display: flex; flex-direction: column; gap: var(--space-4); }

.logos { display: grid; grid-template-columns: 1.4fr 1.4fr 1fr 1.2fr; gap: 10px; margin-bottom: var(--space-5); }
.symbols { display: flex; gap: 10px; }
.logos__cell {
	display: flex;
	align-items: center;
	justify-content: center;
	flex: 1;
	min-height: 100px;
	background: #fff;
	border: 1px solid var(--border-subtle);
	border-radius: var(--radius-md);
}
.logos .logos__cell { height: 150px; }
.logos__cell--dark { background: var(--fgg-navy); }
.logos img { max-width: 85%; max-height: 80%; }
.symbols img { width: 72px; }

.hexmotif { display: flex; flex-wrap: wrap; align-items: center; gap: 28px; }
.hexmotif__grid { display: grid; grid-template-columns: repeat(6, 46px); gap: 2px 4px; }
.hexmotif__tile { display: block; width: 46px; height: 52px; clip-path: var(--hex-clip); }
.hexmotif__tile--r2 { margin-left: 25px; margin-top: -12px; }
.hexmotif__note { max-width: 200px; margin: 0; font: var(--type-body-sm); color: var(--text-muted); }
.hexmotif__note code { font: 12px var(--font-mono); }

.illustrations { width: 100%; table-layout: fixed; border-spacing: var(--space-1); }
.illustrations th {
	padding: var(--space-2);
	font: var(--type-label);
	color: var(--text-strong);
	text-align: left;
	overflow-wrap: anywhere;
}
.illustrations .illustrations__page { width: 24%; }
.illustrations .illustrations__theme { text-align: center; }
.illustrations__sample {
	padding: var(--space-1) var(--space-2);
	background: var(--surface-page);
	border: 1px solid var(--border-subtle);
}
.illustrations__sample svg { display: block; width: 100%; height: auto; max-width: 216px; margin-inline: auto; }
</style>
