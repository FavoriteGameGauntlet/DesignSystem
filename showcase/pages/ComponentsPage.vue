<script setup lang="ts">
import { ref } from 'vue'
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
} from '../../src'
import { triggerGlyphs } from '../../src/components/Icon/triggerGlyphs'
import Section from '../Section.vue'

const readmes = import.meta.glob<string>('../../src/components/*/README.md', { query: '?raw', import: 'default', eager: true })
const doc = (name: string) => readmes[`../../src/components/${name}/README.md`]

const checkA = ref(true)
const checkB = ref(false)
const length = ref('short')
const swA = ref(true)
const swB = ref(false)
const tabA = ref('all')
const tabB = ref('mine')
const hours = ref('24')
const name = ref('')
const platform = ref('')
const status = ref('')
const dialogOpen = ref(false)

const groups = ['Core', 'Forms', 'Feedback', 'Navigation', 'Game']
// The page itself lives at #components, so a group link scrolls instead of changing the hash.
const jump = (group: string) => document.getElementById(`components-${group}`)?.scrollIntoView({ behavior: 'smooth' })
</script>

<template>
	<h1 class="title">Components</h1>
	<p class="lead">Vue 3 components, one folder each. Every card has its own docs.</p>

	<nav class="jump">
		<a v-for="g in groups" :key="g" :href="`#components-${g}`" @click.prevent="jump(g)">{{ g }}</a>
	</nav>

	<section id="components-Core" class="group">
		<h2 class="group__title">Core</h2>
		<div class="grid">
			<Section title="Icon" subtitle="Interface, navigation and trigger glyphs in text colour" :doc="doc('Icon')">
				<div class="row">
					<Icon name="trophy" :size="20" />
					<Icon name="map" :size="24" />
					<Icon name="gamepad-2" :size="28" />
					<Icon name="flag" :size="24" color="var(--accent)" />
					<Icon name="hexagon" :size="32" color="var(--player-3)" />
				</div>
				<div class="row icons">
					<span class="destination"><Icon name="nav-history" :size="20" />История</span>
					<span class="destination"><Icon name="nav-manual-change" :size="20" />Ручное изменение</span>
				</div>
				<div class="row icons">
					<Icon v-for="name in Object.keys(triggerGlyphs)" :key="name" :name="name" :size="18" :title="name" />
				</div>
			</Section>

			<Section title="Button" subtitle="Variants, sizes and icons" :doc="doc('Button')">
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

			<Section title="IconButton" subtitle="Variants and sizes" :doc="doc('IconButton')">
				<div class="row">
					<IconButton icon="x" label="Закрыть" />
					<IconButton icon="search" label="Поиск" variant="outline" />
					<IconButton icon="plus" label="Добавить" variant="primary" />
					<IconButton icon="settings" label="Настройки" variant="secondary" />
					<IconButton icon="heart" label="Нравится" size="sm" />
					<IconButton icon="heart" label="Нравится" size="lg" />
				</div>
			</Section>

			<Section title="Badge" subtitle="Tones and the status dot" :doc="doc('Badge')">
				<div class="row">
					<Badge tone="neutral">Новая</Badge>
					<Badge tone="accent">Неделя 2</Badge>
					<Badge tone="navy">Бэклог</Badge>
					<Badge tone="success" dot>Пройдено</Badge>
					<Badge tone="danger" dot>Брошено</Badge>
					<Badge tone="info" dot>В процессе</Badge>
				</div>
			</Section>

			<Section title="Tag" subtitle="Chips: plain, selected, removable" :doc="doc('Tag')">
				<div class="row">
					<Tag>RPG</Tag>
					<Tag selected>Roguelike</Tag>
					<Tag removable>Switch</Tag>
					<Tag selected removable>Co-op</Tag>
				</div>
			</Section>

			<Section title="Card" subtitle="Surface, interactive and accent bar" :doc="doc('Card')">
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
		</div>
	</section>

	<section id="components-Forms" class="group">
		<h2 class="group__title">Forms</h2>
		<div class="grid">
			<Section title="Input" subtitle="Label, icon, hint and error" :doc="doc('Input')">
				<div class="row row--top">
					<Input v-model="name" class="field-demo" label="Название игры" icon="search" placeholder="Hades, Celeste…" />
					<Input v-model="hours" class="field-demo" label="Часы" hint="Примерно, можно округлить" />
					<Input class="field-demo" label="Имя" error="Введите имя" model-value="" />
				</div>
			</Section>

			<Section title="Select" subtitle="Native select with label" :doc="doc('Select')">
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

			<Section title="Checkbox" subtitle="Checked, unchecked, disabled" :doc="doc('Checkbox')">
				<div class="col">
					<Checkbox v-model="checkA" label="Финальный босс" />
					<Checkbox v-model="checkB" label="Все достижения" />
					<Checkbox :model-value="false" disabled label="Недоступно" />
				</div>
			</Section>

			<Section title="Radio" subtitle="Single choice" :doc="doc('Radio')">
				<div class="col">
					<Radio v-model="length" name="len" value="short" label="До 10 часов" />
					<Radio v-model="length" name="len" value="mid" label="10–30 часов" />
					<Radio v-model="length" name="len" value="long" disabled label="Больше 30 часов" />
				</div>
			</Section>

			<Section title="Switch" subtitle="On and off" :doc="doc('Switch')">
				<div class="col">
					<Switch v-model="swA" label="Скрывать спойлеры" />
					<Switch v-model="swB" label="Уведомления" />
					<Switch :model-value="false" disabled label="Недоступно" />
				</div>
			</Section>
		</div>
	</section>

	<section id="components-Feedback" class="group">
		<h2 class="group__title">Feedback</h2>
		<div class="grid">
			<Section title="ProgressBar" subtitle="Sizes, labels and player colours" :doc="doc('ProgressBar')">
				<div class="col col--lg progress-demo">
					<ProgressBar :value="62" label="Прогресс" show-value />
					<ProgressBar :value="35" color="var(--player-2)" size="lg" />
					<ProgressBar :value="80" color="var(--player-4)" size="sm" />
				</div>
			</Section>

			<Section title="Toast" subtitle="Notification tones" :doc="doc('Toast')">
				<div class="col toasts">
					<Toast tone="capture" title="Маша захватила «Северный лес»">+3 территории за Hollow Knight</Toast>
					<Toast tone="success" title="Игра пройдена" />
					<Toast tone="danger" title="Не удалось сохранить" />
					<Toast tone="info" title="Событие началось" closable />
				</div>
			</Section>

			<Section title="Tooltip" subtitle="Hover or focus the tile" :doc="doc('Tooltip')">
				<div class="tooltip-demo">
					<Tooltip content="Нейтральная территория"><HexTile :size="56" label="0" /></Tooltip>
				</div>
			</Section>

			<Section title="Dialog" subtitle="Modal box with sunken footer (inline here; the button opens the real overlay)" :doc="doc('Dialog')">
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
		</div>
	</section>

	<section id="components-Navigation" class="group">
		<h2 class="group__title">Navigation</h2>
		<div class="grid">
			<Section title="Tabs" subtitle="Underline and pill variants" :doc="doc('Tabs')">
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
		</div>
	</section>

	<section id="components-Game" class="group">
		<h2 class="group__title">Game</h2>
		<div class="grid">
			<Section title="PlayerAvatar" subtitle="Player colours, ring, sizes" :doc="doc('PlayerAvatar')">
				<div class="row">
					<PlayerAvatar name="Маша К" color="var(--player-2)" :size="40" />
					<PlayerAvatar name="Илья П" color="var(--player-4)" :size="56" />
					<PlayerAvatar name="Аня С" color="var(--player-6)" :size="56" ring />
					<PlayerAvatar name="Олег Т" color="var(--player-1)" :size="72" />
				</div>
			</Section>

			<Section title="HexTile" subtitle="Owners, selected, contested" :doc="doc('HexTile')">
				<div class="row">
					<HexTile :size="64" />
					<HexTile color="var(--player-1)" label="3" :size="64" />
					<HexTile color="var(--player-2)" label="5" :size="64" selected />
					<HexTile color="var(--player-3)" :size="64" contested />
					<HexTile color="var(--player-5)" label="1" :size="40" interactive />
				</div>
			</Section>

			<Section title="StatTile" subtitle="Plain and inverse tiles" :doc="doc('StatTile')">
				<div class="row row--top">
					<StatTile class="stat-demo" label="Территории" value="12" suffix="/37" icon="hexagon" delta="+3" />
					<StatTile class="stat-demo" label="Часов" value="128" suffix="ч" icon="clock" />
					<StatTile class="stat-demo" label="Пройдено" value="9" icon="trophy" delta="-1" inverse />
				</div>
			</Section>

			<Section title="GameCard" subtitle="Statuses and progress" :doc="doc('GameCard')">
				<div class="row row--top">
					<GameCard class="game-demo" title="Hollow Knight" platform="Switch" status="playing" :progress="62" :hours="24" :reward="3" player="Маша" player-color="var(--player-2)" />
					<GameCard class="game-demo" title="Celeste" platform="PC" status="done" :progress="100" :hours="9" :reward="2" player="Илья" player-color="var(--player-4)" />
					<GameCard class="game-demo" title="Hades" platform="PS5" status="backlog" />
				</div>
			</Section>
		</div>
	</section>
</template>

<style scoped>
.title { margin: 0 0 var(--space-2); font: var(--type-h1); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.lead { margin: 0 0 var(--space-4); font: var(--type-body); color: var(--text-muted); }
.jump { display: flex; gap: var(--space-2); margin-bottom: var(--space-6); }
.jump a {
	padding: var(--space-1) var(--space-3);
	font: var(--type-label);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
	color: var(--text-body);
	text-decoration: none;
	border: var(--border-width) solid var(--border-default);
	border-radius: var(--radius-pill);
}
.jump a:hover { background: var(--surface-sunken); }
.group { margin-bottom: var(--space-8); scroll-margin-top: var(--space-6); }
.group__title { margin: 0 0 var(--space-3); font: var(--type-h4); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(440px, 1fr)); gap: var(--space-4); align-items: start; }

.row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3); }
.icons { margin-top: var(--space-4); }
.destination { display: inline-flex; align-items: center; gap: var(--space-2); font: var(--type-label); text-transform: uppercase; letter-spacing: var(--tracking-label); }
.row--top { align-items: flex-start; }
.col { display: flex; flex-direction: column; gap: var(--space-3); }
.col--lg { gap: var(--space-5); }

.card-demo { width: 180px; }
.card-demo__note { font: var(--type-body-sm); color: var(--text-muted); }
.field-demo { width: 240px; }
.progress-demo { max-width: 420px; }
.toasts { align-items: flex-start; }
.tooltip-demo { padding: 44px 0 0 90px; }
.stat-demo { width: 200px; }
.game-demo { width: 240px; }
</style>
