<script setup lang="ts">
const urls = {
	...import.meta.glob<string>('../../{assets,fonts}/**/*.{svg,woff2}', { query: '?url', import: 'default', eager: true }),
	...import.meta.glob<string>('../../{tokens.json,tokens.css,README.md}', { query: '?url', import: 'default', eager: true }),
}

const files = Object.entries(urls)
	.map(([path, url]) => ({ path: path.replace('../../', ''), url }))
	.sort((a, b) => a.path.localeCompare(b.path))
</script>

<template>
	<h1 class="title">Files</h1>
	<p class="lead">Everything the system ships besides the components.</p>

	<div class="list">
		<a v-for="f in files" :key="f.path" class="file" :href="f.url" target="_blank" rel="noopener">
			<span class="file__path">{{ f.path }}</span>
		</a>
	</div>
</template>

<style scoped>
.title { margin: 0 0 var(--space-2); font: var(--type-h1); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.lead { margin: 0 0 var(--space-6); font: var(--type-body); color: var(--text-muted); }
.list { background: var(--surface-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); }
.file { display: block; padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--border-subtle); text-decoration: none; }
.file:last-child { border-bottom: 0; }
.file:hover { background: var(--surface-sunken); }
.file__path { font: var(--type-mono); color: var(--text-strong); }
</style>
