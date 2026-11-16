import raw from '../tokens.json'

export interface ColorToken {
	name: string
	value: string | Record<string, string>
	usage?: string
}
export interface ValueToken {
	name: string
	value: string
	usage?: string
}
export interface TypeStyle {
	name: string
	fontSize: string
	fontWeight: number
	lineHeight: number
	usage?: string
}

interface Tokens {
	color: { themes: { id: string; name: string }[]; tokens: ColorToken[] }
	type: {
		fonts: { family: string; file: string; weight: string; style: string }[]
		families: Record<string, string>
		groups: { name: string; family: string; styles: TypeStyle[] }[]
	}
	spacing: { tokens: ValueToken[] }
	radius: { tokens: ValueToken[] }
	shadow: { tokens: ValueToken[] }
	layout: { tokens: ValueToken[] }
	timing: { tokens: ValueToken[] }
	scale: { note: string; tokens: ValueToken[] }
}

export const tokens = raw as unknown as Tokens
export const themes = tokens.color.themes

const byName = new Map(tokens.color.tokens.map((t) => [t.name, t]))

/** The colour a token has in a theme, with `{alias}` references followed. */
export function resolveColor(name: string, theme: string, depth = 0): string {
	const token = byName.get(name)
	if (!token) return name
	const value = typeof token.value === 'string' ? token.value : (token.value[theme] ?? token.value[themes[0].id])
	const alias = /^\{(.+)\}$/.exec(value)
	return alias && depth < 8 ? resolveColor(alias[1], theme, depth + 1) : value
}

export const isThemed = (t: ColorToken) => typeof t.value !== 'string'

const GROUPS: [string, RegExp][] = [
	['Brand', /^fgg-/],
	['Navy scale', /^navy-/],
	['Amber scale', /^amber-/],
	['Status scales', /^(green|red|blue)-/],
	['Players and map', /^(player|territory)-/],
	['Surfaces', /^surface-/],
	['Text', /^text-/],
	['Borders and focus', /^(border|focus)-/],
	['Accent', /^accent/],
	['Feedback', /^(success|danger|info)/],
]

export const colorGroups = GROUPS.map(([title, re]) => ({
	title,
	tokens: tokens.color.tokens.filter((t) => re.test(t.name)),
})).filter((g) => g.tokens.length)
