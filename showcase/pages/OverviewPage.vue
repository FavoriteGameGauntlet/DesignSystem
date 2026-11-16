<script setup lang="ts">
import readme from '../../README.md?raw'
import Cover from '../Cover.vue'
import Markdown from '../Markdown.vue'
</script>

<template>
	<Cover class="cover" />
	<Markdown :source="readme" />
</template>

<style scoped>
.cover { margin-bottom: var(--space-8); border-radius: var(--radius-lg); }
</style>
