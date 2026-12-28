import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// Published by GitHub Pages under /docs/.  Links inside pages are relative.
	site: 'https://moralesresearch.github.io',
	base: '/docs',
	vite: { plugins: [tailwindcss()] },
	integrations: [
		starlight({
			title: 'Docs :: Morales Research Inc',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://git.moralesresearch.org/web/documentation' }],
			sidebar: [
				{
					label: 'Welcome',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Getting Started', link: '/welcome/gettingstarted/' },
					],
				},
				{
					label: 'OpenSun OS',
					items: [{ autogenerate: { directory: 'opensun' } }],
				},
				{
					label: 'Ferret ML',
					items: [
						{label: 'Getting Started on Ferret ML', link: '/ferret/ferretml-gs/'},
					],
				},
				{
					label: 'PDF Compiler',
					items: [
						{label: 'Getting Started on PDF Compiler', link: '/pdfcompiler/pdfcompiler-gs/'},
					],
				},
			],
			customCss: ['./src/tailwind.css'],
		}),
	],
});
