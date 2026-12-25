import { mkdir, writeFile } from 'node:fs/promises'
import { iconSvg } from '../src/components/Icon/glyphs.ts'
import { triggerGlyphs } from '../src/components/Icon/triggerGlyphs.ts'

const output = new URL('../dist/triggers/', import.meta.url)
await mkdir(output, { recursive: true })
for (const [name, glyph] of Object.entries(triggerGlyphs)) {
	await writeFile(new URL(name + '.svg', output), iconSvg(glyph) + '\n')
}
