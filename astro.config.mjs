// @ts-check
import { defineConfig } from 'astro/config';

const prerenderEntrypoint = decodeURIComponent(
	new URL('./node_modules/astro/dist/entrypoints/prerender.js', import.meta.url).pathname.replace(
		/^\/([A-Za-z]:)/,
		'$1',
	),
);

// https://astro.build/config
export default defineConfig({
	vite: {
		resolve: {
			alias: {
				'astro/entrypoints/prerender': prerenderEntrypoint,
			},
		},
	},
});
