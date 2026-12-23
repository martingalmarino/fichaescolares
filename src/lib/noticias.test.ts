import { describe, expect, it } from 'vitest';
import {
	enVentanaNews,
	enlacesRelacionados,
	estaPublicada,
	jsonLdNota,
	jsonLdPortada,
	newsSitemapXml,
	notasEnPaginaPortada,
	ordenarPorPublicacion,
	recortePortada,
	rutaNota,
	rutaPortadaNoticias,
	slugJurisdiccion,
	srcImagenVariante,
	tituloPortadaNoticias,
	tituloSeo,
	totalPaginasPortada,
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

describe('portada de noticias', () => {
	const nota = (slug: string, publicado: string, extra: Record<string, unknown> = {}) => ({
		data: { ...base, slug, publicado, titulo: slug, ...extra },
	});

	it('arma recortes 16x9 y 4x3 desde la imagen de la nota', () => {
		expect(srcImagenVariante({ slug: 'paritaria-docente-cordoba', imagen: { src: '16x9.webp', alt: '', pie: '', credito: '', licencia: '', origen: '' } }, '4x3')).toBe(
			'/noticias/paritaria-docente-cordoba/4x3.webp',
		);
		expect(srcImagenVariante({ slug: 'paritaria-docente-cordoba', imagen: { src: '/noticias/paritaria-docente-cordoba/16x9.webp', alt: '', pie: '', credito: '', licencia: '', origen: '' } }, '16x9')).toBe(
			'/noticias/paritaria-docente-cordoba/16x9.webp',
		);
	});

	it('deja la nota más reciente como apertura y pagina el resto de a 12', () => {
		const notas = Array.from({ length: 23 }, (_, i) =>
			nota(`n${i + 1}`, `2026-12-${String(23 - Math.floor(i / 2)).padStart(2, '0')}T${String(12 - (i % 2)).padStart(2, '0')}:00:00-03:00`),
		);
		expect(totalPaginasPortada(23)).toBe(2);
		expect(rutaPortadaNoticias(1)).toBe('/noticias/');
		expect(rutaPortadaNoticias(2)).toBe('/noticias/pagina/2/');
		expect(tituloPortadaNoticias(1)).toBe('Noticias docentes de Argentina | Aulita');
		expect(tituloPortadaNoticias(2)).toBe('Noticias docentes de Argentina — página 2 | Aulita');

		const pagina1 = recortePortada(notas, 1);
		expect(pagina1.destacadas).toHaveLength(3);
		expect(pagina1.tarjetas).toHaveLength(12);
		expect(pagina1.ultimaHora).toHaveLength(8);
		expect(pagina1.siguiente).toBe('/noticias/pagina/2/');
		expect(pagina1.destacadas[0]?.data.slug).toBe(ordenarPorPublicacion(notas)[0]?.data.slug);
		expect(new Set([...pagina1.destacadas, ...pagina1.tarjetas].map((item) => item.data.slug)).size).toBe(15);

		const pagina2 = recortePortada(notas, 2);
		expect(pagina2.destacadas).toHaveLength(0);
		expect(pagina2.tarjetas).toHaveLength(8);
		expect(pagina2.anterior).toBe('/noticias/');
		expect(pagina2.siguiente).toBeUndefined();
		const slugsPagina1 = new Set(notasEnPaginaPortada(notas, 1).map((item) => item.data.slug));
		for (const item of pagina2.tarjetas) expect(slugsPagina1.has(item.data.slug)).toBe(false);
	});

	it('respeta una nota destacada si el dato existe', () => {
		const notas = [
			nota('reciente', '2026-12-23T12:00:00-03:00'),
			nota('elegida', '2026-12-22T12:00:00-03:00', { destacada: true }),
			nota('vieja', '2026-12-21T12:00:00-03:00'),
		];
		expect(recortePortada(notas, 1).destacadas.map((item) => item.data.slug)).toEqual(['elegida', 'reciente', 'vieja']);
		expect(recortePortada(notas, 1).ultimaHora.map((item) => item.data.slug)).toEqual(['reciente', 'elegida', 'vieja']);
	});

	it('arma CollectionPage e ItemList con la URL y las notas de cada página', () => {
		const notas = [nota('uno', '2026-12-23T12:00:00-03:00'), nota('dos', '2026-12-22T12:00:00-03:00')];
		const portada = jsonLdPortada(notas, 1);
		const pagina2 = jsonLdPortada(notas.slice(1), 2);
		const grafo = portada['@graph'] as Record<string, unknown>[];
		const grafo2 = pagina2['@graph'] as Record<string, unknown>[];
		expect(grafo[0]).toMatchObject({ '@type': 'CollectionPage', name: 'Noticias docentes de Argentina', url: 'https://www.aulita.com.ar/noticias/' });
		expect(grafo[1]).toMatchObject({ '@type': 'ItemList', numberOfItems: 2 });
		expect(grafo2[0]).toMatchObject({
			'@type': 'CollectionPage',
			name: 'Noticias docentes de Argentina — página 2',
			url: 'https://www.aulita.com.ar/noticias/pagina/2/',
		});
		expect(grafo2[1]).toMatchObject({ '@type': 'ItemList', numberOfItems: 1 });
	});
});
