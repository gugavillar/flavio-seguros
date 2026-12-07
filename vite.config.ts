import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const config = defineConfig({
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
		},
		tsconfigPaths: true,
	},
	ssr: {
		noExternal: ['@aws-sdk/*'],
	},
	plugins: [
		devtools(),
		nitro(),
		// this is the plugin that enables path aliases
		tailwindcss(),
		tanstackStart({
			server: {
				build: {
					inlineCss: true,
				},
			},
		}),
		viteReact(),
	],
})

export default config
