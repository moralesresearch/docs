import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// Published by GitHub Pages under /docs/.  Links inside pages are relative.
	site: 'https://moralesresearch.github.io',
	base: '/docs',
	redirects: { '/welcome/gettingstarted': '/docs/' },
	vite: { plugins: [tailwindcss()] },
	integrations: [
		starlight({
			title: 'Morales Research Docs',
			logo: { src: './src/assets/mark.svg' },
			lastUpdated: false,
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/moralesresearch/docs' }],
			sidebar: [
				{ label: 'All projects', link: '/' },
				{
					label: 'OpenSun OS',
					items: [{ autogenerate: { directory: 'opensun' } }],
				},
				{
					label: 'Ferret ML',
					items: [
						{label: 'Getting started', link: '/ferret/ferretml-gs/'},
					],
				},
				{
					label: 'PDF Compiler',
					items: [
						{label: 'Getting started', link: '/pdfcompiler/pdfcompiler-gs/'},
					],
				},
			],
			customCss: ['@fontsource-variable/inter', './src/tailwind.css', './src/custom.css'],
		}),
	],
});
