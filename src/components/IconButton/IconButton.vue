<script setup lang="ts">
import { computed } from 'vue'
import Icon from '../Icon/Icon.vue'

const SIZE = { sm: 32, md: 40, lg: 48 }

const props = withDefaults(
	defineProps<{
		icon: string
		size?: 'sm' | 'md' | 'lg'
		variant?: 'ghost' | 'primary' | 'secondary' | 'outline'
		label?: string
		disabled?: boolean
	}>(),
	{ size: 'md', variant: 'ghost' },
)

const dim = computed(() => SIZE[props.size])
</script>

<template>
	<button
		class="icon-btn"
		:class="`icon-btn--${variant}`"
		:aria-label="label"
		:title="label"
		:disabled="disabled"
		:style="{ width: `${dim}px`, height: `${dim}px` }"
	>
		<Icon :name="icon" :size="Math.round(dim * 0.48)" />
	</button>
</template>

<style scoped>
.icon-btn {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	padding: 0;
	color: var(--fg);
	background: var(--bg);
	border: none;
	border-radius: var(--radius-sm);
	cursor: pointer;
	transition: background var(--dur-fast) var(--ease-out);
}
.icon-btn:not(:disabled):hover { background: var(--hover); }
.icon-btn:disabled { opacity: 0.4; cursor: not-allowed; }

.icon-btn--ghost { --bg: transparent; --hover: var(--surface-sunken); --fg: var(--text-strong); }
.icon-btn--outline { --bg: transparent; --hover: var(--surface-sunken); --fg: var(--text-strong); border: var(--border-width-strong) solid var(--border-strong); }
.icon-btn--primary { --bg: var(--accent); --hover: var(--accent-hover); --fg: var(--text-on-accent); }
.icon-btn--secondary { --bg: var(--surface-contrast); --hover: var(--surface-contrast-hover); --fg: var(--text-on-contrast); }
</style>
