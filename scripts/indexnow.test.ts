import { describe, expect, it } from 'vitest';
import {
	INDEXNOW_KEY,
	KEY_LOCATION,
	SITIO,
	analizarArchivosCambiados,
	construirPayload,
	filtrarUrlsCanonicas,
	mensajeEstadoIndexNow,
	rutaDesdePaginaEstatica,
	urlCanonica,
	urlsDesdeCalendario,
	urlsDesdeSitemapXml,
	urlsPortadaNoticias,
} from './indexnow.mjs';

const notaRioNegro = `---
titulo: "Río Negro"
slug: rio-negro-unter-rechazo-propuesta-salarial-no-inicio-2027
jurisdiccion: Río Negro
publicado: "2026-12-24T08:45:00-03:00"
borrador: false
---
Cuerpo
`;

const notaBorrador = `---
titulo: "Borrador"
slug: nota-borrador
jurisdiccion: Córdoba
publicado: "2026-12-24T08:45:00-03:00"
borrador: true
---
Cuerpo
`;

describe('mapeo archivo → URL', () => {
	it('arma la URL de una nota con jurisdicción y slug del frontmatter', () => {
		const analisis = analizarArchivosCambiados(['src/content/noticias/rio-negro-unter-rechazo-propuesta-salarial-no-inicio-2027.md'], {
			leer: () => notaRioNegro,
			listarNoticias: () => [{ archivo: 'src/content/noticias/rio-negro-unter-rechazo-propuesta-salarial-no-inicio-2027.md', texto: notaRioNegro }],
		});
		expect(analisis.global).toBe(false);
		expect(analisis.urls).toContain(`${SITIO}/noticias/rio-negro/rio-negro-unter-rechazo-propuesta-salarial-no-inicio-2027/`);
		expect(analisis.urls).toContain(`${SITIO}/noticias/`);
	});

	it('omite borradores y usa el markdown anterior si la nota se borró', () => {
		const borrador = analizarArchivosCambiados(['src/content/noticias/nota-borrador.md'], {
			leer: () => notaBorrador,
			listarNoticias: () => [],
		});
		expect(borrador.urls.filter((url) => url.includes('/noticias/cordoba/'))).toEqual([]);

		const borrada = analizarArchivosCambiados(['src/content/noticias/rio-negro-unter-rechazo-propuesta-salarial-no-inicio-2027.md'], {
			leer: () => null,
			leerAnterior: () => notaRioNegro,
			listarNoticias: () => [],
		});
		expect(borrada.urls).toContain(`${SITIO}/noticias/rio-negro/rio-negro-unter-rechazo-propuesta-salarial-no-inicio-2027/`);
	});

	it('en un JSON de calendario avisa solo las jurisdicciones que cambiaron', () => {
		const anterior = {
			anio: 2027,
			actualizado: '2026-12-20',
			jurisdicciones: {
				'rio-negro': { actualizado: '2026-12-19', inicio: '2027-03-01' },
				cordoba: { actualizado: '2026-12-10', inicio: '2027-03-01' },
			},
		};
		const actual = {
			anio: 2027,
			actualizado: '2026-12-21',
			jurisdicciones: {
				'rio-negro': { actualizado: '2026-12-21', inicio: '2027-03-02' },
				cordoba: { actualizado: '2026-12-10', inicio: '2027-03-01' },
			},
		};
		expect(urlsDesdeCalendario(actual, anterior).sort()).toEqual(
			[
				`${SITIO}/calendario-escolar-2027/`,
				`${SITIO}/calendario-escolar-2027/rio-negro/`,
				`${SITIO}/vacaciones-de-invierno-2027/`,
			].sort(),
		);
	});

	it('mapea páginas estáticas y trata las dinámicas como plantilla', () => {
		expect(rutaDesdePaginaEstatica('src/pages/index.astro')).toBe(`${SITIO}/`);
		expect(rutaDesdePaginaEstatica('src/pages/contacto.astro')).toBe(`${SITIO}/contacto/`);
		expect(rutaDesdePaginaEstatica('src/pages/noticias/index.astro')).toBe(`${SITIO}/noticias/`);
		expect(rutaDesdePaginaEstatica('src/pages/calendario-escolar-2027/index.astro')).toBe(`${SITIO}/calendario-escolar-2027/`);
		expect(rutaDesdePaginaEstatica('src/pages/news-sitemap.xml.ts')).toBeNull();
		expect(rutaDesdePaginaEstatica('src/pages/noticias/[jurisdiccion]/[slug].astro')).toBeNull();

		const plantilla = analizarArchivosCambiados(['src/pages/noticias/[jurisdiccion]/[slug].astro'], {
			listarNoticias: () => [],
		});
		expect(plantilla.global).toBe(true);
		expect(plantilla.urls).toEqual([]);
	});

	it('no avisa nada si solo cambian archivos de IndexNow', () => {
		const analisis = analizarArchivosCambiados(
			['scripts/indexnow.mjs', `public/${INDEXNOW_KEY}.txt`, '.github/workflows/indexnow.yml', 'package.json'],
			{ listarNoticias: () => [] },
		);
		expect(analisis.global).toBe(false);
		expect(analisis.urls).toEqual([]);
	});
});

describe('sitemaps y payload', () => {
	it('filtra el sitemap por lastmod reciente y exige barra final', () => {
		const xml = `<?xml version="1.0"?>
<urlset>
  <url><loc>${SITIO}/calendario-escolar-2027/</loc><lastmod>2026-12-25T12:00:00.000Z</lastmod></url>
  <url><loc>${SITIO}/contacto/</loc><lastmod>2026-11-01T12:00:00.000Z</lastmod></url>
  <url><loc>${SITIO}/noticias/</loc></url>
</urlset>`;
		expect(urlsDesdeSitemapXml(xml, { ahora: new Date('2026-12-26T18:00:00.000Z') })).toEqual([`${SITIO}/calendario-escolar-2027/`]);
	});

	it('arma el payload IndexNow solo con URLs canónicas', () => {
		const payload = construirPayload([
			`${SITIO}/noticias/`,
			'https://www.aulita.com.ar/noticias',
			'https://aulita.com.ar/noticias/',
			`${SITIO}/news-sitemap.xml`,
			`${SITIO}/noticias/`,
		]);
		expect(payload).toEqual({
			host: 'www.aulita.com.ar',
			key: INDEXNOW_KEY,
			keyLocation: KEY_LOCATION,
			urlList: [`${SITIO}/noticias/`],
		});
		expect(urlCanonica(`${SITIO}/calendario-escolar-2027`)).toBe(`${SITIO}/calendario-escolar-2027/`);
		expect(filtrarUrlsCanonicas([`${SITIO}/`])).toEqual([`${SITIO}/`]);
		expect(urlsPortadaNoticias(16)).toEqual([`${SITIO}/noticias/`, `${SITIO}/noticias/pagina/2/`]);
	});

	it('explica los estados HTTP de IndexNow', () => {
		expect(mensajeEstadoIndexNow(200)).toMatch(/200/);
		expect(mensajeEstadoIndexNow(202)).toMatch(/202/);
		expect(mensajeEstadoIndexNow(400)).toMatch(/400/);
		expect(mensajeEstadoIndexNow(403)).toMatch(/403/);
		expect(mensajeEstadoIndexNow(422)).toMatch(/422/);
		expect(mensajeEstadoIndexNow(429)).toMatch(/429/);
	});
});
