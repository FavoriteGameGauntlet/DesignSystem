import { mkdir, writeFile } from 'node:fs/promises'
import { iconSvg } from '../src/components/Icon/glyphs.ts'
import { navigationGlyphs } from '../src/components/Icon/navigationGlyphs.ts'
import { triggerGlyphs } from '../src/components/Icon/triggerGlyphs.ts'

const families = { navigation: navigationGlyphs, triggers: triggerGlyphs }
const family = process.argv[2]
if (!Object.hasOwn(families, family)) throw new Error('Expected navigation or triggers')

const output = new URL(`../dist/${family}/`, import.meta.url)
await mkdir(output, { recursive: true })
for (const [name, glyph] of Object.entries(families[family])) {
	await writeFile(new URL(name + '.svg', output), iconSvg(glyph) + '\n')
}
