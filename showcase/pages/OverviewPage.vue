<script setup lang="ts">
import readme from '../../README.md?raw'
import Cover from '../Cover.vue'
import Markdown from '../Markdown.vue'

const overview = readme.replace('(assets/illustrations/README.md)', '(#brand)')
</script>

<template>
	<Cover class="cover" />
	<Markdown :source="overview" />
</template>

<style scoped>
.cover { margin-bottom: var(--space-8); border-radius: var(--radius-lg); }
</style>
