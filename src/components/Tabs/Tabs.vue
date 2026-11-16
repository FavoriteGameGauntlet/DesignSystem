<script setup lang="ts">
import { computed } from 'vue'

type TabItem = string | { value: string; label: string; count?: number }

const props = withDefaults(defineProps<{ items?: TabItem[]; variant?: 'underline' | 'pill' }>(), {
	items: () => [],
	variant: 'underline',
})

const selected = defineModel<string>()

const tabs = computed(() => props.items.map((i) => (typeof i === 'string' ? { value: i, label: i } : i)))
</script>

<template>
	<div class="tabs" :class="`tabs--${variant}`" role="tablist">
		<button
			v-for="t in tabs"
			:key="t.value"
			class="tabs__tab"
			:class="{ 'tabs__tab--on': t.value === selected }"
			role="tab"
			:aria-selected="t.value === selected"
			@click="selected = t.value"
		>
			{{ t.label }}
			<span v-if="'count' in t && t.count != null" class="tabs__count">{{ t.count }}</span>
		</button>
	</div>
</template>

<style scoped>
.tabs { display: flex; }
.tabs--underline { gap: 24px; border-bottom: 1px solid var(--border-subtle); }
.tabs--pill { gap: 4px; padding: 4px; background: var(--surface-sunken); border-radius: var(--radius-md); }

.tabs__tab {
	position: relative;
	display: inline-flex;
	align-items: center;
	gap: 6px;
	padding: 0;
	font: 700 13px/1 var(--font-display);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	color: var(--text-muted);
	background: transparent;
	border: 0;
	cursor: pointer;
}
.tabs__tab--on { color: var(--text-strong); }
.tabs--underline .tabs__tab { height: 44px; }
.tabs--underline .tabs__tab--on::after {
	content: '';
	position: absolute;
	left: 0;
	right: 0;
	bottom: -1px;
	height: 3px;
	border-radius: 2px;
	background: var(--accent);
}
.tabs--pill .tabs__tab { height: 34px; padding: 0 14px; border-radius: var(--radius-sm); }
.tabs--pill .tabs__tab--on { background: var(--surface-card); box-shadow: var(--shadow-1); }

.tabs__count { font-family: var(--font-mono); font-weight: 500; letter-spacing: 0; color: var(--text-subtle); }
</style>
