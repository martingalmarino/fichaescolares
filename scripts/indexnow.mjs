#!/usr/bin/env node
// Avisa a IndexNow las URLs nuevas o cambiadas de https://www.aulita.com.ar
// Uso:
//   node scripts/indexnow.mjs
//   node scripts/indexnow.mjs --urls https://www.aulita.com.ar/noticias/
//   INDEXNOW_URLS="url1 url2" node scripts/indexnow.mjs

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const HOST = 'www.aulita.com.ar';
export const SITIO = `https://${HOST}`;
export const INDEXNOW_KEY = '36a660fe35ba5e9296d7deb6a3268529';
export const KEY_LOCATION = `${SITIO}/${INDEXNOW_KEY}.txt`;
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
export const MAX_URLS = 10_000;
export const LASTMOD_RECIENTE_MS = 48 * 60 * 60 * 1000;

const SLUG_JURISDICCION = {
	Nacional: 'nacional',
	CABA: 'caba',
	'Buenos Aires': 'buenos-aires',
	Catamarca: 'catamarca',
	Chaco: 'chaco',
	Chubut: 'chubut',
	Córdoba: 'cordoba',
	Corrientes: 'corrientes',
	'Entre Ríos': 'entre-rios',
	Formosa: 'formosa',
	Jujuy: 'jujuy',
	'La Pampa': 'la-pampa',
	'La Rioja': 'la-rioja',
	Mendoza: 'mendoza',
	Misiones: 'misiones',
	Neuquén: 'neuquen',
	'Río Negro': 'rio-negro',
	Salta: 'salta',
	'San Juan': 'san-juan',
	'San Luis': 'san-luis',
	'Santa Cruz': 'santa-cruz',
	'Santa Fe': 'santa-fe',
	'Santiago del Estero': 'santiago-del-estero',
	'Tierra del Fuego': 'tierra-del-fuego',
	Tucumán: 'tucuman',
};

const NOTAS_DESTACADAS_PORTADA = 3;
const TARJETAS_POR_PAGINA = 12;
const ISO_PUBLICACION = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?-03:00$/;

const ARCHIVOS_IGNORADOS = [
	/^public\/[a-f0-9]{32}\.txt$/,
	/^scripts\/indexnow(\.test)?\.(mjs|ts)$/,
	/^\.github\/workflows\/indexnow\.yml$/,
	/^vitest\.config\.ts$/,
	/^package\.json$/,
	/^package-lock\.json$/,
	/^src\/content\/noticias\/README\.md$/,
	/^src\/content\/noticias\/\.gitkeep$/,
	/^docs\//,
	/^laminas-pack\//,
	/^README\.md$/,
	/^AGENTS\.md$/,
];

const PREFIJOS_GLOBALES = [
	'src/layouts/',
	'src/components/',
	'src/styles/',
	'src/lib/',
	'src/islands/',
	'src/data/',
	'astro.config.',
	'tailwind.config.',
	'vercel.json',
];

/** @param {string} jurisdiccion */
export function slugJurisdiccion(jurisdiccion) {
	if (SLUG_JURISDICCION[jurisdiccion]) return SLUG_JURISDICCION[jurisdiccion];
	return jurisdiccion
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.toLowerCase()
		.replaceAll(' ', '-');
}

/** @param {string} texto @param {string} campo */
export function campoFrontmatter(texto, campo) {
	const bloque = texto.match(/^---\n([\s\S]*?)\n---/);
	if (!bloque) return '';
	const linea = bloque[1].match(new RegExp(`^${campo}:\\s*(.*)$`, 'm'));
	return linea ? linea[1].trim().replace(/^["']|["']$/g, '') : '';
}

/** @param {string} texto */
export function notaDesdeMarkdown(texto) {
	const slug = campoFrontmatter(texto, 'slug');
	const jurisdiccion = campoFrontmatter(texto, 'jurisdiccion');
	const publicado = campoFrontmatter(texto, 'publicado');
	const borrador = campoFrontmatter(texto, 'borrador') === 'true';
	return { slug, jurisdiccion, publicado, borrador };
}

/** @param {{ slug: string, jurisdiccion: string, publicado: string, borrador: boolean }} nota */
export function notaPublicada(nota) {
	return Boolean(nota.slug && nota.jurisdiccion && !nota.borrador && ISO_PUBLICACION.test(nota.publicado));
}

/** @param {{ slug: string, jurisdiccion: string }} nota */
export function urlNota(nota) {
	return `${SITIO}/noticias/${slugJurisdiccion(nota.jurisdiccion)}/${nota.slug}/`;
}

/** @param {number} totalNotas */
export function urlsPortadaNoticias(totalNotas) {
	const urls = [`${SITIO}/noticias/`];
	const cupoPrimera = NOTAS_DESTACADAS_PORTADA + TARJETAS_POR_PAGINA;
	const paginas = totalNotas <= cupoPrimera ? 1 : 1 + Math.ceil((totalNotas - cupoPrimera) / TARJETAS_POR_PAGINA);
	for (let pagina = 2; pagina <= paginas; pagina += 1) urls.push(`${SITIO}/noticias/pagina/${pagina}/`);
	return urls;
}

/**
 * @param {string} archivo
 * @returns {string | null}
 */
export function rutaDesdePaginaEstatica(archivo) {
	if (!archivo.startsWith('src/pages/')) return null;
	if (archivo === 'src/pages/404.astro') return null;
	if (/\.(xml|json)\.ts$/.test(archivo) || archivo.endsWith('.xml.ts') || archivo.endsWith('.json.ts')) return null;
	if (!archivo.endsWith('.astro') && !archivo.endsWith('.md')) return null;
	const relativa = archivo.slice('src/pages/'.length).replace(/\.(astro|md)$/, '');
	if (relativa.split('/').some((parte) => parte.includes('['))) return null;
	if (relativa === 'index') return `${SITIO}/`;
	const sinIndex = relativa.replace(/\/index$/, '');
	return `${SITIO}/${sinIndex}/`;
}

/** @param {string} archivo */
export function esPlantillaDinamica(archivo) {
	return archivo.startsWith('src/pages/') && archivo.split('/').some((parte) => parte.includes('['));
}

/** @param {string} archivo */
export function esCambioGlobal(archivo) {
	if (ARCHIVOS_IGNORADOS.some((regla) => regla.test(archivo))) return false;
	if (archivo.startsWith('src/data/calendario-escolar/')) return false;
	if (esPlantillaDinamica(archivo)) return true;
	return PREFIJOS_GLOBALES.some((prefijo) => archivo === prefijo || archivo.startsWith(prefijo));
}

/** @param {string} archivo */
export function esArchivoIgnorado(archivo) {
	return ARCHIVOS_IGNORADOS.some((regla) => regla.test(archivo));
}

/**
 * @param {unknown} actual
 * @param {unknown} anterior
 */
export function urlsDesdeCalendario(actual, anterior) {
	if (!actual || typeof actual !== 'object' || !('anio' in actual) || !('jurisdicciones' in actual)) return [];
	const anio = actual.anio;
	const urls = new Set();
	const nacional = `${SITIO}/calendario-escolar-${anio}/`;
	const invierno = `${SITIO}/vacaciones-de-invierno-${anio}/`;
	const jurisdicciones = actual.jurisdicciones && typeof actual.jurisdicciones === 'object' ? actual.jurisdicciones : {};
	const previas =
		anterior && typeof anterior === 'object' && 'jurisdicciones' in anterior && anterior.jurisdicciones && typeof anterior.jurisdicciones === 'object'
			? anterior.jurisdicciones
			: null;

	if (!previas) {
		urls.add(nacional);
		urls.add(invierno);
		for (const slug of Object.keys(jurisdicciones)) urls.add(`${nacional}${slug}/`);
		return [...urls];
	}

	const raizCambio = JSON.stringify({ ...actual, jurisdicciones: undefined }) !== JSON.stringify({ ...anterior, jurisdicciones: undefined });
	if (raizCambio) {
		urls.add(nacional);
		urls.add(invierno);
	}

	const slugs = new Set([...Object.keys(jurisdicciones), ...Object.keys(previas)]);
	for (const slug of slugs) {
		if (JSON.stringify(jurisdicciones[slug] ?? null) !== JSON.stringify(previas[slug] ?? null)) {
			urls.add(`${nacional}${slug}/`);
			urls.add(nacional);
			urls.add(invierno);
		}
	}
	return [...urls];
}

/**
 * @param {string} xml
 * @param {{ ahora?: Date, ventanaMs?: number }} [opciones]
 */
export function urlsDesdeSitemapXml(xml, opciones = {}) {
	const ahora = opciones.ahora ?? new Date();
	const ventanaMs = opciones.ventanaMs ?? LASTMOD_RECIENTE_MS;
	const urls = [];
	const bloques = xml.match(/<url\b[\s\S]*?<\/url>/g) ?? [];
	for (const bloque of bloques) {
		const loc = bloque.match(/<loc>\s*([^<]+)\s*<\/loc>/)?.[1]?.trim();
		const lastmod = bloque.match(/<(?:lastmod|news:publication_date)>\s*([^<]+)\s*<\/(?:lastmod|news:publication_date)>/)?.[1]?.trim();
		if (!loc || !lastmod) continue;
		const fecha = Date.parse(lastmod.includes('T') ? lastmod : `${lastmod}T12:00:00.000Z`);
		if (Number.isNaN(fecha)) continue;
		if (ahora.getTime() - fecha > ventanaMs) continue;
		const canonica = urlCanonica(loc);
		if (canonica) urls.push(canonica);
	}
	return urls;
}

/** @param {string} xml */
export function locsDeSitemapIndex(xml) {
	return [...xml.matchAll(/<sitemap>[\s\S]*?<loc>\s*([^<]+)\s*<\/loc>[\s\S]*?<\/sitemap>/g)].map((match) => match[1].trim());
}

/** @param {string} valor */
export function urlCanonica(valor) {
	try {
		const url = new URL(valor, SITIO);
		if (url.protocol !== 'https:' || url.hostname !== HOST) return null;
		if (url.search || url.hash) return null;
		let path = url.pathname;
		if (path !== '/' && !path.endsWith('/')) {
			if (/\.[a-z0-9]+$/i.test(path)) return null;
			path = `${path}/`;
		}
		if (!path.endsWith('/')) return null;
		return `${SITIO}${path}`;
	} catch {
		return null;
	}
}

/** @param {string[]} urls */
export function filtrarUrlsCanonicas(urls) {
	const vistas = new Set();
	const salida = [];
	for (const valor of urls) {
		const canonica = urlCanonica(valor);
		if (!canonica || vistas.has(canonica)) continue;
		vistas.add(canonica);
		salida.push(canonica);
		if (salida.length >= MAX_URLS) break;
	}
	return salida;
}

/** @param {string[]} urlList */
export function construirPayload(urlList) {
	return {
		host: HOST,
		key: INDEXNOW_KEY,
		keyLocation: KEY_LOCATION,
		urlList: filtrarUrlsCanonicas(urlList),
	};
}

/** @param {number} status @param {string} [cuerpo] */
export function mensajeEstadoIndexNow(status, cuerpo = '') {
	const extra = cuerpo.trim() ? ` ${cuerpo.trim()}` : '';
	if (status === 200) return `IndexNow OK (200): URLs recibidas.${extra}`;
	if (status === 202) return `IndexNow aceptado (202): la clave se validará enseguida.${extra}`;
	if (status === 400) return `IndexNow 400: pedido inválido (formato, host o URLs).${extra}`;
	if (status === 403) return `IndexNow 403: clave inválida o archivo de clave inaccesible.${extra}`;
	if (status === 422) return `IndexNow 422: URLs que no coinciden con el host o la clave.${extra}`;
	if (status === 429) return `IndexNow 429: demasiados pedidos; reintentar más tarde.${extra}`;
	return `IndexNow ${status}: respuesta inesperada.${extra}`;
}

/**
 * @param {string[]} archivos
 * @param {{
 *   leer?: (ruta: string) => string | null,
 *   leerAnterior?: (ruta: string) => string | null,
 *   listarNoticias?: () => { archivo: string, texto: string }[],
 * }} [opciones]
 */
export function analizarArchivosCambiados(archivos, opciones = {}) {
	const leer = opciones.leer ?? leerArchivoLocal;
	const leerAnterior = opciones.leerAnterior ?? (() => null);
	const listarNoticias = opciones.listarNoticias ?? listarNoticiasLocales;
	const urls = new Set();
	let global = false;
	let noticiasCambiadas = false;

	for (const archivo of archivos) {
		if (esArchivoIgnorado(archivo)) continue;

		const noticia = archivo.match(/^src\/content\/noticias\/([^/]+)\.md$/);
		if (noticia) {
			noticiasCambiadas = true;
			const actual = leer(archivo);
			const previa = leerAnterior(archivo);
			for (const texto of [actual, previa]) {
				if (!texto) continue;
				const datos = notaDesdeMarkdown(texto);
				if (notaPublicada(datos)) urls.add(urlNota(datos));
			}
			continue;
		}

		const imagenNota = archivo.match(/^public\/noticias\/([^/]+)\//);
		if (imagenNota) {
			noticiasCambiadas = true;
			const slug = imagenNota[1];
			for (const nota of listarNoticias()) {
				const datos = notaDesdeMarkdown(nota.texto);
				if (datos.slug === slug && notaPublicada(datos)) urls.add(urlNota(datos));
			}
			continue;
		}

		const calendario = archivo.match(/^src\/data\/calendario-escolar\/(\d{4})\.json$/);
		if (calendario) {
			const actualTxt = leer(archivo);
			const previoTxt = leerAnterior(archivo);
			let actual = null;
			let previo = null;
			try {
				actual = actualTxt ? JSON.parse(actualTxt) : null;
				previo = previoTxt ? JSON.parse(previoTxt) : null;
			} catch {
				actual = null;
				previo = null;
			}
			if (actual) for (const url of urlsDesdeCalendario(actual, previo)) urls.add(url);
			else if (previo) for (const url of urlsDesdeCalendario(previo, null)) urls.add(url);
			continue;
		}

		const pagina = rutaDesdePaginaEstatica(archivo);
		if (pagina) {
			urls.add(pagina);
			continue;
		}

		if (esCambioGlobal(archivo) || archivo.startsWith('src/pages/') || archivo.startsWith('public/')) {
			global = true;
		}
	}

	if (noticiasCambiadas) {
		const publicadas = listarNoticias().filter((nota) => notaPublicada(notaDesdeMarkdown(nota.texto))).length;
		for (const url of urlsPortadaNoticias(publicadas)) urls.add(url);
	}

	return { urls: filtrarUrlsCanonicas([...urls]), global };
}

function raizRepo() {
	return resolve(dirname(fileURLToPath(import.meta.url)), '..');
}

/** @param {string} ruta */
function leerArchivoLocal(ruta) {
	const absoluta = join(raizRepo(), ruta);
	if (!existsSync(absoluta)) return null;
	return readFileSync(absoluta, 'utf8');
}

function listarNoticiasLocales() {
	const carpeta = join(raizRepo(), 'src/content/noticias');
	if (!existsSync(carpeta)) return [];
	return readdirSync(carpeta)
		.filter((nombre) => nombre.endsWith('.md') && nombre !== 'README.md')
		.map((nombre) => ({
			archivo: `src/content/noticias/${nombre}`,
			texto: readFileSync(join(carpeta, nombre), 'utf8'),
		}));
}

/** @param {string[]} args */
function git(args) {
	return execFileSync('git', args, { cwd: raizRepo(), encoding: 'utf8' }).trim();
}

/** @param {string} sha @param {string} ruta */
function leerEnCommit(sha, ruta) {
	try {
		return git(['show', `${sha}:${ruta}`]);
	} catch {
		return null;
	}
}

function archivosDelDiff() {
	const despues = process.env.GITHUB_SHA || git(['rev-parse', 'HEAD']);
	let antes = process.env.INDEXNOW_BEFORE || process.env.GITHUB_EVENT_BEFORE || '';
	if (!antes || /^0+$/.test(antes)) {
		try {
			antes = git(['rev-parse', `${despues}~1`]);
		} catch {
			antes = '';
		}
	}
	if (!antes) return { antes: '', despues, archivos: [] };
	const salida = git(['diff', '--name-only', '--diff-filter=ACMRD', antes, despues]);
	return {
		antes,
		despues,
		archivos: salida ? salida.split('\n').filter(Boolean) : [],
	};
}

/** @param {string} valor */
export function parsearListaUrls(valor) {
	return filtrarUrlsCanonicas(
		valor
			.split(/[\s,]+/)
			.map((item) => item.trim())
			.filter(Boolean),
	);
}

async function obtenerTexto(url) {
	const respuesta = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'AulitaIndexNow/1.0' } });
	const cuerpo = await respuesta.text();
	return { ok: respuesta.ok, status: respuesta.status, cuerpo, lastModified: respuesta.headers.get('last-modified') };
}

async function urlsDesdeSitemapsEnVivo(ahora = new Date()) {
	const urls = new Set();
	const indice = await obtenerTexto(`${SITIO}/sitemap-index.xml`);
	const sitemaps = indice.ok ? locsDeSitemapIndex(indice.cuerpo) : [`${SITIO}/sitemap-0.xml`];
	for (const sitemap of sitemaps) {
		const xml = await obtenerTexto(sitemap);
		if (xml.ok) for (const url of urlsDesdeSitemapXml(xml.cuerpo, { ahora })) urls.add(url);
	}
	const news = await obtenerTexto(`${SITIO}/news-sitemap.xml`);
	if (news.ok) for (const url of urlsDesdeSitemapXml(news.cuerpo, { ahora })) urls.add(url);
	return [...urls];
}

/**
 * @param {string[]} urls
 * @param {{ timeoutMs?: number, intervaloMs?: number, desde?: Date | null }} [opciones]
 */
export async function esperarProduccion(urls, opciones = {}) {
	const timeoutMs = opciones.timeoutMs ?? 12 * 60 * 1000;
	const intervaloMs = opciones.intervaloMs ?? 10_000;
	const desde = opciones.desde ?? null;
	const objetivo = filtrarUrlsCanonicas([`${SITIO}/`, ...urls]).slice(0, 8);
	const clave = KEY_LOCATION;
	const limite = Date.now() + timeoutMs;

	while (Date.now() < limite) {
		try {
			const claveViva = await obtenerTexto(clave);
			const claveOk = claveViva.status === 200 && claveViva.cuerpo.trim() === INDEXNOW_KEY;
			const paginas = [];
			for (const url of objetivo) paginas.push(await obtenerTexto(url));
			const paginasOk = paginas.every((pagina) => pagina.status === 200);
			const deployNuevo =
				!desde ||
				paginas.some((pagina) => {
					if (!pagina.lastModified) return false;
					return Date.parse(pagina.lastModified) >= desde.getTime() - 2 * 60 * 1000;
				});
			if (claveOk && paginasOk && deployNuevo) return true;
			console.log(
				`Esperando producción: clave=${claveViva.status} paginas=${paginas.map((pagina) => pagina.status).join(',')} lastmod=${paginas[0]?.lastModified ?? 'n/d'}`,
			);
		} catch (error) {
			console.log(`Esperando producción: ${error instanceof Error ? error.message : error}`);
		}
		await new Promise((resolve) => setTimeout(resolve, intervaloMs));
	}
	return false;
}

/** @param {ReturnType<typeof construirPayload>} payload */
export async function enviarIndexNow(payload) {
	if (payload.urlList.length === 0) {
		console.log('IndexNow: no hay URLs para enviar.');
		return { status: 0, ok: true };
	}
	const respuesta = await fetch(INDEXNOW_ENDPOINT, {
		method: 'POST',
		headers: { 'content-type': 'application/json; charset=utf-8' },
		body: JSON.stringify(payload),
	});
	const cuerpo = await respuesta.text();
	console.log(mensajeEstadoIndexNow(respuesta.status, cuerpo));
	console.log(`IndexNow envió ${payload.urlList.length} URL(s):`);
	for (const url of payload.urlList) console.log(`- ${url}`);
	return { status: respuesta.status, ok: respuesta.status === 200 || respuesta.status === 202, cuerpo };
}

function urlsManuales() {
	const args = process.argv.slice(2);
	const indice = args.indexOf('--urls');
	if (indice >= 0) return parsearListaUrls(args.slice(indice + 1).join(' '));
	if (process.env.INDEXNOW_URLS) return parsearListaUrls(process.env.INDEXNOW_URLS);
	return [];
}

function debeEsperar() {
	if (process.argv.includes('--skip-wait')) return false;
	if (process.env.INDEXNOW_SKIP_WAIT === '1') return false;
	return process.env.CI === 'true' || process.env.GITHUB_ACTIONS === 'true' || process.argv.includes('--wait');
}

async function main() {
	try {
		const manuales = urlsManuales();
		let urls = manuales;
		let desde = null;

		let usarSitemaps = false;

		if (manuales.length === 0) {
			const diff = archivosDelDiff();
			console.log(`Archivos cambiados (${diff.archivos.length}):`);
			for (const archivo of diff.archivos) console.log(`- ${archivo}`);

			const analisis = analizarArchivosCambiados(diff.archivos, {
				leer: (ruta) => leerArchivoLocal(ruta) ?? (diff.despues ? leerEnCommit(diff.despues, ruta) : null),
				leerAnterior: (ruta) => (diff.antes ? leerEnCommit(diff.antes, ruta) : null),
			});
			urls = analisis.urls;
			usarSitemaps = analisis.global;
			if (diff.despues) {
				try {
					desde = new Date(git(['show', '-s', '--format=%cI', diff.despues]));
				} catch {
					desde = null;
				}
			}
		}

		urls = filtrarUrlsCanonicas(urls);
		if (urls.length === 0 && !usarSitemaps) {
			console.log('IndexNow: nada que avisar en este deploy.');
			return;
		}

		if (debeEsperar()) {
			const listo = await esperarProduccion(urls, { desde: manuales.length ? null : desde });
			if (!listo) {
				console.log('IndexNow: timeout esperando el deploy de producción; no se envió el aviso.');
				return;
			}
		} else {
			const claveViva = await obtenerTexto(KEY_LOCATION);
			if (claveViva.status !== 200 || claveViva.cuerpo.trim() !== INDEXNOW_KEY) {
				console.log(`IndexNow: el archivo de clave todavía no está vivo (${claveViva.status}).`);
				return;
			}
		}

		if (usarSitemaps) {
			console.log('Cambio de plantilla o dato global: se filtran sitemaps por lastmod reciente.');
			const recientes = await urlsDesdeSitemapsEnVivo();
			urls = filtrarUrlsCanonicas([...urls, ...recientes]);
		}

		if (urls.length === 0) {
			console.log('IndexNow: nada que avisar en este deploy.');
			return;
		}

		await enviarIndexNow(construirPayload(urls));
	} catch (error) {
		console.log(`IndexNow: error no bloqueante: ${error instanceof Error ? error.message : error}`);
	}
}

const esteArchivo = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === esteArchivo) {
	await main();
}
