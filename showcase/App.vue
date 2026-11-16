<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import {
	Badge,
	Button,
	Card,
	Checkbox,
	Dialog,
	GameCard,
	HexTile,
	Icon,
	IconButton,
	Input,
	PlayerAvatar,
	ProgressBar,
	Radio,
	Select,
	StatTile,
	Switch,
	Tabs,
	Tag,
	Toast,
	Tooltip,
} from '../src'
import Cover from './Cover.vue'
import Section from './Section.vue'

const logo = (name: string) => new URL(`../assets/logo/${name}.svg`, import.meta.url).href

const dark = ref(false)
watchEffect(() => {
	document.documentElement.dataset.theme = dark.value ? 'dark' : 'light'
})

const checkA = ref(true)
const checkB = ref(false)
const lenght = ref('short')
const swA = ref(true)
const swB = ref(false)
const tabA = ref('all')
const tabB = ref('mine')
const hours = ref('24')
const name = ref('')
const platform = ref('')
const status = ref('')
const dialogOpen = ref(false)

const hexRow1 = ['--player-1', '--player-2', '--territory-neutral', '--player-1', '--player-3', '--territory-neutral']
const hexRow2 = ['--player-2', '--player-4', '--player-1', '--territory-neutral', '--player-3', '--player-4']
</script>

<template>
	<main class="page">
		<header class="head">
			<h1 class="head__title">Favorite Game Gauntlet — Design System</h1>
			<Button variant="outline" size="sm" @click="dark = !dark">{{ dark ? 'Светлая тема' : 'Тёмная тема' }}</Button>
		</header>

		<Cover class="page__cover" />

		<div class="grid">
			<Section title="Logo" subtitle="Lockups and symbol variants">
				<div class="logos">
					<div class="logos__cell"><img :src="logo('fgg-horizontal')" alt="Horizontal logo" /></div>
					<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-horizontal-on-dark')" alt="Horizontal logo on dark" /></div>
					<div class="logos__cell"><img :src="logo('fgg-stacked')" alt="Stacked logo" /></div>
					<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-wordmark-on-dark')" alt="Wordmark on dark" /></div>
				</div>
				<div class="symbols">
					<div class="logos__cell"><img :src="logo('fgg-symbol')" alt="Symbol" /></div>
					<div class="logos__cell"><img :src="logo('fgg-symbol-mono')" alt="Symbol, mono" /></div>
					<div class="logos__cell"><img :src="logo('fgg-symbol-black')" alt="Symbol, black" /></div>
					<div class="logos__cell"><img :src="logo('fgg-symbol-small')" alt="Symbol, small sizes" /></div>
					<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-symbol-on-dark')" alt="Symbol on dark" /></div>
					<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-symbol-small-on-dark')" alt="Symbol, small sizes on dark" /></div>
					<div class="logos__cell logos__cell--dark"><img :src="logo('fgg-symbol-white')" alt="Symbol, white" /></div>
				</div>
			</Section>

			<Section title="HexMotif" subtitle="Pointy-top hexagon from the symbol = territory tile">
				<div class="hexmotif">
					<img :src="logo('fgg-symbol')" alt="Favorite Game Gauntlet symbol" width="120" />
					<div class="hexmotif__grid">
						<span v-for="(c, i) in hexRow1" :key="`a${i}`" class="hexmotif__tile" :style="{ background: `var(${c})` }" />
						<span v-for="(c, i) in hexRow2" :key="`b${i}`" class="hexmotif__tile hexmotif__tile--r2" :style="{ background: `var(${c})` }" />
					</div>
					<p class="hexmotif__note">Clip with <code>--hex-clip</code>. The amber bar of the G is the accent stroke for progress and active states.</p>
				</div>
			</Section>

			<Section title="Icon" subtitle="Lucide glyphs in text colour">
				<div class="row">
					<Icon name="trophy" :size="20" />
					<Icon name="map" :size="24" />
					<Icon name="gamepad-2" :size="28" />
					<Icon name="flag" :size="24" color="var(--accent)" />
					<Icon name="hexagon" :size="32" color="var(--player-3)" />
				</div>
			</Section>

			<Section title="Button" subtitle="Variants, sizes and icons">
				<div class="col">
					<div class="row">
						<Button icon="flag">Захватить</Button>
						<Button variant="secondary">Вторичная</Button>
						<Button variant="outline">Отмена</Button>
						<Button variant="ghost">Пропустить</Button>
						<Button variant="danger">Удалить</Button>
					</div>
					<div class="row">
						<Button size="sm">Small</Button>
						<Button size="md">Medium</Button>
						<Button size="lg" icon-right="arrow-right">Large</Button>
						<Button disabled>Disabled</Button>
					</div>
				</div>
			</Section>

			<Section title="IconButton" subtitle="Variants and sizes">
				<div class="row">
					<IconButton icon="x" label="Закрыть" />
					<IconButton icon="search" label="Поиск" variant="outline" />
					<IconButton icon="plus" label="Добавить" variant="primary" />
					<IconButton icon="settings" label="Настройки" variant="secondary" />
					<IconButton icon="heart" label="Нравится" size="sm" />
					<IconButton icon="heart" label="Нравится" size="lg" />
				</div>
			</Section>

			<Section title="Badge" subtitle="Tones and the status dot">
				<div class="row">
					<Badge tone="neutral">Новая</Badge>
					<Badge tone="accent">Неделя 2</Badge>
					<Badge tone="navy">Бэклог</Badge>
					<Badge tone="success" dot>Пройдено</Badge>
					<Badge tone="danger" dot>Брошено</Badge>
					<Badge tone="info" dot>В процессе</Badge>
				</div>
			</Section>

			<Section title="Tag" subtitle="Chips: plain, selected, removable">
				<div class="row">
					<Tag>RPG</Tag>
					<Tag selected>Roguelike</Tag>
					<Tag removable>Switch</Tag>
					<Tag selected removable>Co-op</Tag>
				</div>
			</Section>

			<Section title="Card" subtitle="Surface, interactive and accent bar">
				<div class="row">
					<Card class="card-demo">
						<b>Базовая</b>
						<div class="card-demo__note">Подпись и рамка</div>
					</Card>
					<Card class="card-demo" interactive accent>
						<b>Интерактивная</b>
						<div class="card-demo__note">Акцент amber</div>
					</Card>
					<Card class="card-demo" elevated accent="var(--player-2)">
						<b>Приподнятая</b>
						<div class="card-demo__note">Цвет игрока</div>
					</Card>
				</div>
			</Section>

			<Section title="Input" subtitle="Label, icon, hint and error">
				<div class="row row--top">
					<Input v-model="name" class="field-demo" label="Название игры" icon="search" placeholder="Hades, Celeste…" />
					<Input v-model="hours" class="field-demo" label="Часы" hint="Примерно, можно округлить" />
					<Input class="field-demo" label="Имя" error="Введите имя" model-value="" />
				</div>
			</Section>

			<Section title="Select" subtitle="Native select with label">
				<div class="row row--top">
					<Select v-model="platform" class="field-demo" label="Платформа" :options="['PC', 'PS5', 'Switch']" />
					<Select
						v-model="status"
						class="field-demo"
						label="Статус"
						hint="Можно изменить позже"
						placeholder="Выберите"
						:options="[
							{ value: 'b', label: 'Бэклог' },
							{ value: 'p', label: 'В процессе' },
						]"
					/>
				</div>
			</Section>

			<Section title="Checkbox" subtitle="Checked, unchecked, disabled">
				<div class="col">
					<Checkbox v-model="checkA" label="Финальный босс" />
					<Checkbox v-model="checkB" label="Все достижения" />
					<Checkbox :model-value="false" disabled label="Недоступно" />
				</div>
			</Section>

			<Section title="Radio" subtitle="Single choice">
				<div class="col">
					<Radio v-model="lenght" name="len" value="short" label="До 10 часов" />
					<Radio v-model="lenght" name="len" value="mid" label="10–30 часов" />
					<Radio v-model="lenght" name="len" value="long" disabled label="Больше 30 часов" />
				</div>
			</Section>

			<Section title="Switch" subtitle="On and off">
				<div class="col">
					<Switch v-model="swA" label="Скрывать спойлеры" />
					<Switch v-model="swB" label="Уведомления" />
					<Switch :model-value="false" disabled label="Недоступно" />
				</div>
			</Section>

			<Section title="Tabs" subtitle="Underline and pill variants">
				<div class="col col--lg">
					<Tabs v-model="tabA" :items="[{ value: 'all', label: 'Все', count: 12 }, 'В процессе', 'Пройдено']" />
					<div>
						<Tabs
							v-model="tabB"
							variant="pill"
							:items="[
								{ value: 'mine', label: 'Мои' },
								{ value: 'friends', label: 'Друзья' },
								{ value: 'all', label: 'Все' },
							]"
						/>
					</div>
				</div>
			</Section>

			<Section title="ProgressBar" subtitle="Sizes, labels and player colours">
				<div class="col col--lg progress-demo">
					<ProgressBar :value="62" label="Прогресс" show-value />
					<ProgressBar :value="35" color="var(--player-2)" size="lg" />
					<ProgressBar :value="80" color="var(--player-4)" size="sm" />
				</div>
			</Section>

			<Section title="Toast" subtitle="Notification tones">
				<div class="col toasts">
					<Toast tone="capture" title="Маша захватила «Северный лес»">+3 территории за Hollow Knight</Toast>
					<Toast tone="success" title="Игра пройдена" />
					<Toast tone="danger" title="Не удалось сохранить" />
					<Toast tone="info" title="Событие началось" closable />
				</div>
			</Section>

			<Section title="Tooltip" subtitle="Hover or focus the tile">
				<div class="tooltip-demo">
					<Tooltip content="Нейтральная территория"><HexTile :size="56" label="0" /></Tooltip>
				</div>
			</Section>

			<Section title="Dialog" subtitle="Modal box with sunken footer (inline here; the button opens the real overlay)">
				<div class="col">
					<Dialog inline title="Отметить прохождение" :width="420" :closable="false">
						Hollow Knight будет отмечена как пройденная, вы получите +3 территории.
						<template #actions>
							<Button variant="ghost">Отмена</Button>
							<Button>Готово</Button>
						</template>
					</Dialog>
					<div><Button variant="outline" @click="dialogOpen = true">Открыть модальное окно</Button></div>
				</div>
				<Dialog :open="dialogOpen" title="Отметить прохождение" :width="420" @close="dialogOpen = false">
					Hollow Knight будет отмечена как пройденная, вы получите +3 территории.
					<template #actions>
						<Button variant="ghost" @click="dialogOpen = false">Отмена</Button>
						<Button @click="dialogOpen = false">Готово</Button>
					</template>
				</Dialog>
			</Section>

			<Section title="PlayerAvatar" subtitle="Player colours, ring, sizes">
				<div class="row">
					<PlayerAvatar name="Маша К" color="var(--player-2)" :size="40" />
					<PlayerAvatar name="Илья П" color="var(--player-4)" :size="56" />
					<PlayerAvatar name="Аня С" color="var(--player-6)" :size="56" ring />
					<PlayerAvatar name="Олег Т" color="var(--player-1)" :size="72" />
				</div>
			</Section>

			<Section title="HexTile" subtitle="Owners, selected, contested">
				<div class="row">
					<HexTile :size="64" />
					<HexTile color="var(--player-1)" label="3" :size="64" />
					<HexTile color="var(--player-2)" label="5" :size="64" selected />
					<HexTile color="var(--player-3)" :size="64" contested />
					<HexTile color="var(--player-5)" label="1" :size="40" interactive />
				</div>
			</Section>

			<Section title="StatTile" subtitle="Plain and inverse tiles">
				<div class="row row--top">
					<StatTile class="stat-demo" label="Территории" value="12" suffix="/37" icon="hexagon" delta="+3" />
					<StatTile class="stat-demo" label="Часов" value="128" suffix="ч" icon="clock" />
					<StatTile class="stat-demo" label="Пройдено" value="9" icon="trophy" delta="-1" inverse />
				</div>
			</Section>

			<Section title="GameCard" subtitle="Statuses and progress">
				<div class="row row--top">
					<GameCard class="game-demo" title="Hollow Knight" platform="Switch" status="playing" :progress="62" :hours="24" :reward="3" player="Маша" player-color="var(--player-2)" />
					<GameCard class="game-demo" title="Celeste" platform="PC" status="done" :progress="100" :hours="9" :reward="2" player="Илья" player-color="var(--player-4)" />
					<GameCard class="game-demo" title="Hades" platform="PS5" status="backlog" />
				</div>
			</Section>
		</div>
	</main>
</template>

<style scoped>
.page { max-width: var(--container-max); margin: 0 auto; padding: var(--space-6); }
.head { display: flex; align-items: center; gap: var(--space-4); margin-bottom: var(--space-6); }
.head__title {
	flex: 1;
	margin: 0;
	font: var(--type-h2);
	letter-spacing: var(--tracking-display);
	text-transform: uppercase;
	color: var(--text-strong);
}
.page__cover { margin-bottom: var(--space-6); border-radius: var(--radius-lg); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(440px, 1fr)); gap: var(--space-4); align-items: start; }

.row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3); }
.row--top { align-items: flex-start; }
.col { display: flex; flex-direction: column; gap: var(--space-3); }
.col--lg { gap: var(--space-5); }

.logos { display: grid; grid-template-columns: 1.4fr 1.4fr 1fr 1.2fr; gap: 10px; margin-bottom: var(--space-5); }
.symbols { display: flex; gap: 10px; }
.logos__cell {
	display: flex;
	align-items: center;
	justify-content: center;
	flex: 1;
	min-height: 100px;
	background: #fff;
	border: 1px solid var(--border-subtle);
	border-radius: var(--radius-md);
}
.logos .logos__cell { height: 150px; }
.logos__cell--dark { background: var(--fgg-navy); }
.logos img { max-width: 85%; max-height: 80%; }
.symbols img { width: 72px; }

.hexmotif { display: flex; flex-wrap: wrap; align-items: center; gap: 28px; }
.hexmotif__grid { display: grid; grid-template-columns: repeat(6, 46px); gap: 2px 4px; }
.hexmotif__tile { display: block; width: 46px; height: 52px; clip-path: var(--hex-clip); }
.hexmotif__tile--r2 { margin-left: 25px; margin-top: -12px; }
.hexmotif__note { max-width: 200px; margin: 0; font: var(--type-body-sm); color: var(--text-muted); }
.hexmotif__note code { font: 12px var(--font-mono); }

.card-demo { width: 180px; }
.card-demo__note { font: var(--type-body-sm); color: var(--text-muted); }
.field-demo { width: 240px; }
.progress-demo { max-width: 420px; }
.toasts { align-items: flex-start; }
.tooltip-demo { padding: 44px 0 0 90px; }
.stat-demo { width: 200px; }
.game-demo { width: 240px; }
</style>
