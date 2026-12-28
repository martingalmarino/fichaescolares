// @ts-check
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeEnlacesNoticias from './src/lib/rehype-enlaces-noticias.mjs';
import rehypeFuentesColapsables from './src/lib/rehype-fuentes-colapsables.mjs';
import rehypeTablasNoticias from './src/lib/rehype-tablas-noticias.mjs';

const raiz = dirname(fileURLToPath(import.meta.url));

/** @type {Map<string, string>} */
const lastmodCalendario = new Map();
const carpeta = join(raiz, 'src/data/calendario-escolar');
for (const archivo of readdirSync(carpeta).filter((nombre) => nombre.endsWith('.json'))) {
	const datos = JSON.parse(readFileSync(join(carpeta, archivo), 'utf8'));
	const base = `https://www.aulita.com.ar/calendario-escolar-${datos.anio}/`;
	lastmodCalendario.set(base, datos.actualizado);
	lastmodCalendario.set(`https://www.aulita.com.ar/vacaciones-de-invierno-${datos.anio}/`, datos.actualizado);
	for (const [slug, jurisdiccion] of Object.entries(datos.jurisdicciones)) {
		const fecha = jurisdiccion && typeof jurisdiccion === 'object' && 'actualizado' in jurisdiccion && jurisdiccion.actualizado ? String(jurisdiccion.actualizado) : datos.actualizado;
		lastmodCalendario.set(`${base}${slug}/`, fecha);
	}
}

/** @param {string} nombre */
function slugJurisdiccion(nombre) {
	return nombre
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.toLowerCase()
		.replaceAll(' ', '-');
}

/** @param {string} texto @param {string} campo */
function campoFrontmatter(texto, campo) {
	const bloque = texto.match(/^---\n([\s\S]*?)\n---/);
	if (!bloque) return '';
	const linea = bloque[1].match(new RegExp(`^${campo}:\\s*(.*)$`, 'm'));
	return linea ? linea[1].trim().replace(/^["']|["']$/g, '') : '';
}

const notasPublicadas = [];
const carpetaNoticias = join(raiz, 'src/content/noticias');
if (existsSync(carpetaNoticias)) {
	for (const archivo of readdirSync(carpetaNoticias).filter((nombre) => nombre.endsWith('.md') && nombre !== 'README.md')) {
		const texto = readFileSync(join(carpetaNoticias, archivo), 'utf8');
		const publicado = campoFrontmatter(texto, 'publicado');
		const borrador = campoFrontmatter(texto, 'borrador') === 'true';
		const slug = campoFrontmatter(texto, 'slug');
		const jurisdiccion = campoFrontmatter(texto, 'jurisdiccion');
		if (!borrador && publicado && slug && jurisdiccion) {
			const actualizado = campoFrontmatter(texto, 'actualizado') || publicado;
			notasPublicadas.push({
				url: `https://www.aulita.com.ar/noticias/${slugJurisdiccion(jurisdiccion)}/${slug}/`,
				lastmod: actualizado,
			});
		}
	}
}
for (const nota of notasPublicadas) lastmodCalendario.set(nota.url, nota.lastmod);

// https://astro.build/config
export default defineConfig({
	site: 'https://www.aulita.com.ar',
	output: 'static',
	trailingSlash: 'always',
	integrations: [
		preact(),
		sitemap({
			filter(url) {
				const path = new URL(url).pathname;
				if (path === '/noticias/rss.xml' || path === '/noticias/rss.xml/' || path === '/news-sitemap.xml' || path === '/news-sitemap.xml/') return false;
				if (path === '/noticias/' && notasPublicadas.length === 0) return false;
				return true;
			},
			serialize(item) {
				const lastmod = lastmodCalendario.get(item.url);
				if (lastmod) item.lastmod = new Date(lastmod.includes('T') ? lastmod : `${lastmod}T12:00:00.000Z`);
				return item;
			},
		}),
	],
	markdown: {
		processor: unified({
			rehypePlugins: [rehypeEnlacesNoticias, rehypeFuentesColapsables, rehypeTablasNoticias],
		}),
	},
	redirects: {
		'/laminas-para-colorear/': {
			status: 301,
			destination: '/laminas/',
		},
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
