<script setup lang="ts">
import { computed } from 'vue'
import Badge from '../Badge/Badge.vue'
import Card from '../Card/Card.vue'
import PlayerAvatar from '../PlayerAvatar/PlayerAvatar.vue'
import ProgressBar from '../ProgressBar/ProgressBar.vue'

const STATUS = {
	backlog: ['neutral', 'В планах'],
	playing: ['accent', 'Играю'],
	done: ['success', 'Пройдено'],
	dropped: ['danger', 'Брошено'],
} as const

const props = withDefaults(
	defineProps<{
		title: string
		platform?: string
		cover?: string
		status?: keyof typeof STATUS
		progress?: number
		hours?: number
		player?: string
		playerColor?: string
		reward?: number
		/** Lifts on hover; listen to `click` on the card itself. */
		interactive?: boolean
	}>(),
	{ status: 'playing', playerColor: 'var(--player-1)' },
)

const badge = computed(() => STATUS[props.status])
const meta = computed(() => [props.platform, props.hours != null && `${props.hours} ч`].filter(Boolean).join(' · '))
</script>

<template>
	<Card class="game" :padding="0" :interactive="interactive">
		<div
			class="game__cover"
			:style="cover ? { background: `center/cover url(${cover})` } : undefined"
			:class="{ 'game__cover--empty': !cover }"
		>
			<span v-if="!cover" class="game__placeholder">cover art</span>
			<span class="game__badge game__badge--left"><Badge :tone="badge[0]">{{ badge[1] }}</Badge></span>
			<span v-if="reward != null" class="game__badge game__badge--right"><Badge tone="navy">+{{ reward }} тер.</Badge></span>
		</div>
		<div class="game__body">
			<div>
				<div class="game__title">{{ title }}</div>
				<div class="game__meta">{{ meta }}</div>
			</div>
			<ProgressBar v-if="progress != null" :value="progress" size="sm" :color="playerColor" />
			<div v-if="player" class="game__player">
				<PlayerAvatar :name="player" :color="playerColor" :size="22" />
				{{ player }}
			</div>
		</div>
	</Card>
</template>

<style scoped>
.game { display: flex; flex-direction: column; }
.game__cover {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	aspect-ratio: 16 / 9;
}
.game__cover--empty {
	background: repeating-linear-gradient(135deg, var(--navy-100) 0 10px, var(--navy-50) 10px 20px);
}
.game__placeholder { font: var(--type-mono); font-size: 11px; color: var(--text-subtle); }
.game__badge { position: absolute; top: 10px; }
.game__badge--left { left: 10px; }
.game__badge--right { right: 10px; }
.game__body { display: flex; flex-direction: column; gap: 10px; padding: 16px; }
.game__title { font: var(--type-h4); color: var(--text-strong); }
.game__meta { margin-top: 2px; font: var(--type-caption); color: var(--text-muted); }
.game__player { display: flex; align-items: center; gap: 8px; font: var(--type-body-sm); color: var(--text-body); }
</style>
