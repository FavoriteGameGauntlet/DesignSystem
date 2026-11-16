<script setup lang="ts">
import { ref } from 'vue'
import Markdown from './Markdown.vue'

defineProps<{ title: string; subtitle?: string; doc?: string }>()

const showDoc = ref(false)
</script>

<template>
	<section class="section">
		<header class="section__head">
			<div class="section__heading">
				<h3 class="section__title">{{ title }}</h3>
				<p v-if="subtitle" class="section__subtitle">{{ subtitle }}</p>
			</div>
			<button v-if="doc" class="section__toggle" type="button" :aria-expanded="showDoc" @click="showDoc = !showDoc">
				{{ showDoc ? 'Скрыть доки' : 'Доки' }}
			</button>
		</header>
		<div class="section__body"><slot /></div>
		<div v-if="doc && showDoc" class="section__doc"><Markdown :source="doc" /></div>
	</section>
</template>

<style scoped>
.section {
	background: var(--surface-card);
	border: 1px solid var(--border-subtle);
	border-radius: var(--radius-lg);
	overflow: hidden;
}
.section__head { display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--border-subtle); }
.section__heading { flex: 1; }
.section__title { margin: 0; font: var(--type-label); letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--text-strong); }
.section__subtitle { margin: var(--space-1) 0 0; font: var(--type-caption); color: var(--text-muted); }
.section__toggle {
	padding: 0;
	font: var(--type-label);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	color: var(--text-muted);
	background: none;
	border: 0;
	cursor: pointer;
}
.section__toggle:hover { color: var(--text-strong); }
.section__body { padding: var(--space-5); }
.section__doc { padding: var(--space-4) var(--space-5) var(--space-5); background: var(--surface-sunken); border-top: 1px solid var(--border-subtle); }
</style>
