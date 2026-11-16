import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// `vite` serves the showcase (index.html); `vite build` builds the library.
export default defineConfig({
	plugins: [vue()],
	build: {
		lib: {
			entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
			formats: ['es'],
			fileName: 'fgg-design-system',
			cssFileName: 'fgg-design-system',
		},
		rollupOptions: {
			external: ['vue'],
		},
	},
})
