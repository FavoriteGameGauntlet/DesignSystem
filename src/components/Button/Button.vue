<script setup lang="ts">
import Icon from '../Icon/Icon.vue'

const ICON_SIZE = { sm: 16, md: 18, lg: 20 }

withDefaults(
	defineProps<{
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
		size?: 'sm' | 'md' | 'lg'
		icon?: string
		iconRight?: string
		fullWidth?: boolean
		disabled?: boolean
	}>(),
	{ variant: 'primary', size: 'md' },
)
</script>

<template>
	<button
		class="btn"
		:class="[`btn--${variant}`, `btn--${size}`, { 'btn--full': fullWidth }]"
		:disabled="disabled"
	>
		<Icon v-if="icon" :name="icon" :size="ICON_SIZE[size]" />
		<slot />
		<Icon v-if="iconRight" :name="iconRight" :size="ICON_SIZE[size]" />
	</button>
</template>

<style scoped>
.btn {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	height: var(--h);
	padding: 0 var(--px);
	font: 700 var(--fs) / 1 var(--font-display);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	color: var(--fg);
	background: var(--bg);
	border: var(--border-width-strong) solid var(--bd);
	border-radius: var(--radius-sm);
	cursor: pointer;
	white-space: nowrap;
	transition:
		background var(--dur-fast) var(--ease-out),
		transform var(--dur-fast) var(--ease-out);
}
.btn:not(:disabled):hover { background: var(--hover); }
.btn:not(:disabled):active { background: var(--press); transform: translateY(1px); }
.btn:disabled { opacity: 0.4; cursor: not-allowed; }
.btn--full { width: 100%; }

.btn--sm { --h: 32px; --px: 12px; --fs: 13px; }
.btn--md { --h: 40px; --px: 16px; --fs: 14px; }
.btn--lg { --h: 52px; --px: 22px; --fs: 16px; }

.btn--primary { --bg: var(--accent); --hover: var(--accent-hover); --press: var(--accent-press); --fg: var(--text-on-accent); --bd: transparent; }
.btn--secondary { --bg: var(--surface-contrast); --hover: var(--surface-contrast-hover); --press: var(--surface-contrast-press); --fg: var(--text-on-contrast); --bd: transparent; }
.btn--outline { --bg: transparent; --hover: var(--surface-sunken); --press: var(--border-default); --fg: var(--text-strong); --bd: var(--border-strong); }
.btn--ghost { --bg: transparent; --hover: var(--surface-sunken); --press: var(--border-default); --fg: var(--text-strong); --bd: transparent; }
.btn--danger { --bg: var(--danger); --hover: #ef5d62; --press: var(--red-700); --fg: #fff; --bd: transparent; }
</style>
