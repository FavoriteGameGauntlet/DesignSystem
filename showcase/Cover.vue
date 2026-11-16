<template>
	<svg class="cover" viewBox="0 0 960 300" role="img" aria-label="Favorite Game Gauntlet">
		<rect class="blk navy" x="-14" y="-14" width="412" height="122" />
		<rect class="blk amber" x="402" y="-14" width="156" height="122" />
		<rect class="blk neutral" x="562" y="-14" width="236" height="122" />
		<rect class="blk blue" x="802" y="-14" width="172" height="122" />
		<polygon class="ha" points="314.00,6.00 338.00,19.86 338.00,47.57 314.00,61.43 290.00,47.57 290.00,19.86" />
		<polygon class="hg" points="366.00,6.00 390.00,19.86 390.00,47.57 366.00,61.43 342.00,47.57 342.00,19.86" />
		<polygon class="hg" points="418.00,6.00 442.00,19.86 442.00,47.57 418.00,61.43 394.00,47.57 394.00,19.86" />
		<polygon class="hn" points="522.00,6.00 546.00,19.86 546.00,47.57 522.00,61.43 498.00,47.57 498.00,19.86" />
		<polygon class="hb" points="574.00,6.00 598.00,19.86 598.00,47.57 574.00,61.43 550.00,47.57 550.00,19.86" />
		<polygon class="hn" points="626.00,6.00 650.00,19.86 650.00,47.57 626.00,61.43 602.00,47.57 602.00,19.86" />
		<polygon class="hb" points="678.00,6.00 702.00,19.86 702.00,47.57 678.00,61.43 654.00,47.57 654.00,19.86" />
		<polygon class="ha" points="392.00,51.00 416.00,64.86 416.00,92.57 392.00,106.43 368.00,92.57 368.00,64.86" />
		<polygon class="hn" points="444.00,51.00 468.00,64.86 468.00,92.57 444.00,106.43 420.00,92.57 420.00,64.86" />
		<polygon class="hn" points="496.00,51.00 520.00,64.86 520.00,92.57 496.00,106.43 472.00,92.57 472.00,64.86" />
		<polygon class="hn" points="548.00,51.00 572.00,64.86 572.00,92.57 548.00,106.43 524.00,92.57 524.00,64.86" />
		<polygon class="hb" points="600.00,51.00 624.00,64.86 624.00,92.57 600.00,106.43 576.00,92.57 576.00,64.86" />
		<polygon class="ha" points="652.00,51.00 676.00,64.86 676.00,92.57 652.00,106.43 628.00,92.57 628.00,64.86" />
		<text class="name" x="40" y="226">Favorite Game Gauntlet</text>
		<text class="tag" x="40" y="258">Finish your backlog. Take the map.</text>
	</svg>
</template>

<style scoped>
.cover { display: block; width: 100%; height: auto; }
.blk { rx: var(--radius-lg); }
.navy { fill: var(--surface-contrast); }
.amber { fill: var(--accent); }
.neutral { fill: var(--territory-neutral); }
.blue { fill: var(--player-2); }
.hg { fill: var(--surface-card); }
.ha { fill: var(--accent); }
.hn { fill: var(--surface-contrast); }
.hb { fill: var(--player-2); }
.name { font: 800 64px/0.95 var(--font-display); fill: var(--text-strong); }
.tag { font: 500 14px var(--font-body); fill: var(--text-muted); }
</style>
