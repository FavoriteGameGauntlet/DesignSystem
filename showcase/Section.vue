<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>()
</script>

<template>
	<section class="section">
		<header class="section__head">
			<h2 class="section__title">{{ title }}</h2>
			<p v-if="subtitle" class="section__subtitle">{{ subtitle }}</p>
		</header>
		<div class="section__body"><slot /></div>
	</section>
</template>

<style scoped>
.section {
	background: var(--surface-card);
	border: 1px solid var(--border-subtle);
	border-radius: var(--radius-lg);
	overflow: hidden;
}
.section__head { padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--border-subtle); }
.section__title {
	margin: 0;
	font: var(--type-label);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	color: var(--text-strong);
}
.section__subtitle { margin: var(--space-1) 0 0; font: var(--type-caption); color: var(--text-muted); }
.section__body { padding: var(--space-5); }
</style>
