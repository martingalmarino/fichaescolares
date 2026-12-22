import { describe, expect, it } from 'vitest';
import {
	enVentanaNews,
	enlacesRelacionados,
	estaPublicada,
	jsonLdNota,
	newsSitemapXml,
	ordenarPorPublicacion,
	rutaNota,
	slugJurisdiccion,
	tituloSeo,
} from './noticias';

const base = {
	titulo: 'Paritaria docente en Córdoba',
	bajada: 'Las partes retoman la negociación salarial.',
	slug: 'paritaria-docente-cordoba',
	categoria: 'Paritarias' as const,
	jurisdiccion: 'Córdoba' as const,
	niveles: ['Primario'],
	etiquetas: ['salario'],
	autor: 'Redacción Aulita',
	publicado: '2026-12-22T12:40:00-03:00',
	fecha_hecho: '2026-12-22',
	estado_del_hecho: 'En curso',
	fuentes: [
		{
			organismo: 'Ministerio de Educación de Córdoba',
			url: 'https://www.cba.gov.ar/',
			documento_pagina: 'Comunicado',
			fecha_consulta: '2026-12-22',
		},
	],
	borrador: false,
};

describe('publicación de noticias', () => {
	it('arma la URL por jurisdicción y slug', () => {
		expect(slugJurisdiccion('Córdoba')).toBe('cordoba');
		expect(rutaNota(base)).toBe('/noticias/cordoba/paritaria-docente-cordoba/');
		expect(rutaNota({ jurisdiccion: 'Nacional', slug: 'calendario-escolar' })).toBe('/noticias/nacional/calendario-escolar/');
		expect(rutaNota({ jurisdiccion: 'CABA', slug: 'actos-publicos' })).toBe('/noticias/caba/actos-publicos/');
		expect(rutaNota({ jurisdiccion: 'Buenos Aires', slug: 'titularizaciones' })).toBe('/noticias/buenos-aires/titularizaciones/');
	});

	it('no publica borradores ni notas sin fecha', () => {
		expect(estaPublicada(base)).toBe(true);
		expect(estaPublicada({ ...base, borrador: true })).toBe(false);
		expect(estaPublicada({ ...base, publicado: undefined })).toBe(false);
		expect(estaPublicada({ ...base, publicado: '2026-12-22' })).toBe(false);
	});

	it('ordena por fecha de publicación original descendente', () => {
		const orden = ordenarPorPublicacion([
			{ data: { publicado: '2026-12-20T08:00:00-03:00' } },
			{ data: { publicado: '2026-12-22T12:40:00-03:00' } },
			{ data: { publicado: '2026-12-21T18:00:00-03:00' } },
		]);
		expect(orden.map((nota) => nota.data.publicado)).toEqual([
			'2026-12-22T12:40:00-03:00',
			'2026-12-21T18:00:00-03:00',
			'2026-12-20T08:00:00-03:00',
		]);
	});

	it('arma el title con seo_titulo o titulo', () => {
		expect(tituloSeo(base)).toBe('Paritaria docente en Córdoba | Aulita');
		expect(tituloSeo({ ...base, seo_titulo: 'Paritaria Córdoba' })).toBe('Paritaria Córdoba | Aulita');
	});

	it('enlaza el calendario o el planificador según la categoría', () => {
		expect(enlacesRelacionados({ categoria: 'Calendario', jurisdiccion: 'Córdoba' }).map((item) => item.href)).toEqual([
			'/calendario-escolar-2027/',
			'/calendario-escolar-2027/cordoba/',
		]);
		expect(enlacesRelacionados({ categoria: 'Calendario', jurisdiccion: 'Nacional' })).toHaveLength(1);
		expect(enlacesRelacionados({ categoria: 'Paritarias', jurisdiccion: 'Córdoba' }).map((item) => item.href)).toEqual([
			'/planificador-docente-2027/',
			'/agenda-docente-2027/',
		]);
	});

	it('incluye en el news sitemap solo las notas de las últimas 48 horas', () => {
		const ahora = new Date('2026-12-22T18:00:00-03:00');
		expect(enVentanaNews('2026-12-22T12:40:00-03:00', ahora)).toBe(true);
		expect(enVentanaNews('2026-12-20T12:40:00-03:00', ahora)).toBe(false);
		const xml = newsSitemapXml(
			[
				{ data: base },
				{ data: { ...base, slug: 'vieja', publicado: '2026-12-19T12:40:00-03:00', titulo: 'Nota vieja' } },
			],
			ahora,
		);
		expect(xml).toContain('<news:name>Aulita</news:name>');
		expect(xml).toContain('<news:language>es</news:language>');
		expect(xml).toContain('https://www.aulita.com.ar/noticias/cordoba/paritaria-docente-cordoba/');
		expect(xml).toContain('<news:publication_date>2026-12-22T12:40:00-03:00</news:publication_date>');
		expect(xml).not.toContain('Nota vieja');
	});

	it('arma NewsArticle con URLs absolutas y la redacción', () => {
		const ld = jsonLdNota(base, ['https://www.aulita.com.ar/noticias/paritaria-docente-cordoba/16x9.webp']);
		const graph = ld['@graph'] as Record<string, unknown>[];
		const article = graph[0]!;
		expect(article['@type']).toBe('NewsArticle');
		expect(article.headline).toBe(base.titulo);
		expect(article.datePublished).toBe(base.publicado);
		expect(article.inLanguage).toBe('es-AR');
		expect(article.articleSection).toBe('Paritarias');
		expect((article.author as { url: string }).url).toBe('https://www.aulita.com.ar/noticias/redaccion/');
		expect((article.publisher as { name: string }).name).toBe('Aulita');
		expect(graph[1]!['@type']).toBe('BreadcrumbList');
	});
});
