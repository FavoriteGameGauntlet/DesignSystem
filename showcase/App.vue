<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import { Button } from '../src'
import BrandPage from './pages/BrandPage.vue'
import ColorsPage from './pages/ColorsPage.vue'
import ComponentsPage from './pages/ComponentsPage.vue'
import FilesPage from './pages/FilesPage.vue'
import OverviewPage from './pages/OverviewPage.vue'
import SpacingPage from './pages/SpacingPage.vue'
import TypographyPage from './pages/TypographyPage.vue'

const logo = new URL('../assets/logo/fgg-horizontal.svg', import.meta.url).href
const logoOnDark = new URL('../assets/logo/fgg-horizontal-on-dark.svg', import.meta.url).href

const PAGES = [
	{ id: 'overview', label: 'Overview', view: OverviewPage },
	{ id: 'colors', label: 'Colors', view: ColorsPage },
	{ id: 'typography', label: 'Typography', view: TypographyPage },
	{ id: 'spacing', label: 'Spacing', view: SpacingPage },
	{ id: 'components', label: 'Components', view: ComponentsPage },
	{ id: 'brand', label: 'Brand', view: BrandPage },
	{ id: 'files', label: 'Files', view: FilesPage },
]

const fromHash = () => PAGES.find((p) => p.id === location.hash.slice(1))?.id ?? 'overview'
const current = ref(fromHash())
const onHash = () => {
	current.value = fromHash()
	window.scrollTo({ top: 0 })
}
onMounted(() => window.addEventListener('hashchange', onHash))
onBeforeUnmount(() => window.removeEventListener('hashchange', onHash))

const page = computed(() => PAGES.find((p) => p.id === current.value) ?? PAGES[0])

const dark = ref(false)
watchEffect(() => {
	document.documentElement.dataset.theme = dark.value ? 'dark' : 'light'
})
</script>

<template>
	<div class="shell">
		<aside class="side">
			<a class="side__logo" href="#overview"><img :src="dark ? logoOnDark : logo" alt="Favorite Game Gauntlet" /></a>
			<nav class="side__nav">
				<a
					v-for="p in PAGES"
					:key="p.id"
					class="side__link"
					:class="{ 'side__link--on': p.id === current }"
					:href="`#${p.id}`"
					>{{ p.label }}</a
				>
			</nav>
		</aside>

		<div class="main">
			<header class="top">
				<div class="top__title">Design System</div>
				<Button variant="outline" size="sm" @click="dark = !dark">{{ dark ? 'Светлая тема' : 'Тёмная тема' }}</Button>
			</header>
			<main class="content"><component :is="page.view" /></main>
		</div>
	</div>
</template>

<style scoped>
.shell { display: flex; min-height: 100vh; }
.side {
	position: sticky;
	top: 0;
	flex: none;
	align-self: flex-start;
	width: var(--sidebar-w);
	height: 100vh;
	padding: var(--space-5) var(--space-4);
	background: var(--surface-card);
	border-right: 1px solid var(--border-subtle);
}
.side__logo { display: block; margin-bottom: var(--space-6); }
.side__logo img { display: block; width: 100%; }
.side__nav { display: flex; flex-direction: column; gap: var(--space-1); }
.side__link {
	position: relative;
	padding: var(--space-2) var(--space-3);
	font: 700 13px/1 var(--font-display);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	color: var(--text-muted);
	text-decoration: none;
	border-radius: var(--radius-sm);
}
.side__link:hover { background: var(--surface-sunken); }
.side__link--on { color: var(--text-strong); background: var(--surface-sunken); }
.side__link--on::before {
	content: '';
	position: absolute;
	left: -16px;
	top: 6px;
	bottom: 6px;
	width: 4px;
	border-radius: 0 3px 3px 0;
	background: var(--accent);
}
.main { flex: 1; min-width: 0; }
.top {
	position: sticky;
	top: 0;
	z-index: 10;
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: var(--topbar-h);
	padding: 0 var(--space-6);
	background: var(--surface-page);
	border-bottom: 1px solid var(--border-subtle);
}
.top__title { font: var(--type-label); letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--text-muted); }
.content { max-width: var(--container-max); padding: var(--space-8) var(--space-6); }
</style>
