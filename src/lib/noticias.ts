export const SITIO = 'https://www.aulita.com.ar';
export const AUTOR_REDACCION = 'Redacción Aulita';
export const RUTA_REDACCION = '/noticias/redaccion/';
export const RUTA_PORTADA = '/noticias/';

export const CATEGORIAS = ['Paritarias', 'Calendario', 'Concursos', 'Anuncios', 'Formación'] as const;
export type CategoriaNoticia = (typeof CATEGORIAS)[number];

export const JURISDICCIONES = [
	'Nacional',
	'CABA',
	'Buenos Aires',
	'Catamarca',
	'Chaco',
	'Chubut',
	'Córdoba',
	'Corrientes',
	'Entre Ríos',
	'Formosa',
	'Jujuy',
	'La Pampa',
	'La Rioja',
	'Mendoza',
	'Misiones',
	'Neuquén',
	'Río Negro',
	'Salta',
	'San Juan',
	'San Luis',
	'Santa Cruz',
	'Santa Fe',
	'Santiago del Estero',
	'Tierra del Fuego',
	'Tucumán',
] as const;
export type JurisdiccionNoticia = (typeof JURISDICCIONES)[number];

export const NIVELES = ['Inicial', 'Primario', 'Secundario', 'Superior', 'Adultos', 'Especial', 'Artística', 'Técnico'] as const;
export type NivelNoticia = (typeof NIVELES)[number];

export const ESTADOS_HECHO = ['Anunciado', 'En curso', 'Confirmado', 'Cerrado'] as const;

const SLUG_JURISDICCION: Record<JurisdiccionNoticia, string> = {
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

const OFFSET_PUBLICACION = /-03:00$/;
const ISO_PUBLICACION = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?-03:00$/;

export interface FuenteNoticia {
	organismo: string;
	url: string;
	documento_pagina: string;
	fecha_consulta: string;
}

export interface ImagenNoticia {
	src: string;
	alt: string;
	pie: string;
	credito: string;
	licencia: string;
	origen: string;
}

export interface CorreccionNoticia {
	fecha: string;
	dato_previo: string;
	dato_correcto: string;
	documento: string;
}

export interface DatosNoticia {
	titulo: string;
	bajada: string;
	slug: string;
	categoria: CategoriaNoticia;
	jurisdiccion: JurisdiccionNoticia;
	niveles: string[];
	etiquetas: string[];
	autor: string;
	publicado?: string;
	actualizado?: string;
	fecha_hecho: string;
	estado_del_hecho: string;
	fuentes: FuenteNoticia[];
	imagen?: ImagenNoticia;
	seo_titulo?: string;
	seo_descripcion?: string;
	correcciones?: CorreccionNoticia[];
	borrador: boolean;
}

export interface VarianteImagen {
	src: string;
	ancho: number;
	alto: number;
	recorte: '16:9' | '4:3' | '1:1';
}

export function slugJurisdiccion(jurisdiccion: JurisdiccionNoticia): string {
	return SLUG_JURISDICCION[jurisdiccion];
}

export function jurisdiccionDeSlug(slug: string): JurisdiccionNoticia | undefined {
	return JURISDICCIONES.find((nombre) => SLUG_JURISDICCION[nombre] === slug);
}

export function rutaNota(datos: Pick<DatosNoticia, 'jurisdiccion' | 'slug'>): string {
	return `/noticias/${slugJurisdiccion(datos.jurisdiccion)}/${datos.slug}/`;
}

export function urlAbsoluta(ruta: string, sitio = SITIO): string {
	return new URL(ruta, sitio).href;
}

export function esFechaPublicacion(valor: string): boolean {
	return ISO_PUBLICACION.test(valor) && OFFSET_PUBLICACION.test(valor) && !Number.isNaN(Date.parse(valor));
}

export function estaPublicada(datos: Pick<DatosNoticia, 'publicado' | 'borrador'>): boolean {
	return datos.borrador !== true && typeof datos.publicado === 'string' && esFechaPublicacion(datos.publicado);
}

export function instante(iso: string): number {
	return Date.parse(iso);
}

export function ordenarPorPublicacion<T extends { data: Pick<DatosNoticia, 'publicado'> }>(notas: T[]): T[] {
	return [...notas].sort((a, b) => instante(b.data.publicado ?? '') - instante(a.data.publicado ?? ''));
}

export function fechaVisible(iso: string): string {
	return new Intl.DateTimeFormat('es-AR', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
		timeZone: 'America/Argentina/Buenos_Aires',
	}).format(new Date(iso));
}

export function fechaCorta(iso: string): string {
	return new Intl.DateTimeFormat('es-AR', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
		timeZone: 'America/Argentina/Buenos_Aires',
	}).format(new Date(iso));
}

export function fechaDia(iso: string): string {
	if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
		const [anio, mes, dia] = iso.split('-').map(Number);
		return new Intl.DateTimeFormat('es-AR', {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
			timeZone: 'UTC',
		}).format(new Date(Date.UTC(anio!, mes! - 1, dia!)));
	}
	return fechaVisible(iso);
}

export function tituloSeo(datos: Pick<DatosNoticia, 'titulo' | 'seo_titulo'>): string {
	const base = datos.seo_titulo?.trim() || datos.titulo;
	return base.endsWith('| Aulita') ? base : `${base} | Aulita`;
}

export function descripcionSeo(datos: Pick<DatosNoticia, 'bajada' | 'seo_descripcion'>): string {
	return datos.seo_descripcion?.trim() || datos.bajada;
}

export function srcImagen(datos: Pick<DatosNoticia, 'slug' | 'imagen'>): string | undefined {
	if (!datos.imagen?.src) return undefined;
	const src = datos.imagen.src.trim();
	if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) return src;
	return `/noticias/${datos.slug}/${src.replace(/^\.\//, '')}`;
}

export function srcImagenVariante(
	datos: Pick<DatosNoticia, 'slug' | 'imagen'>,
	variante: '16x9' | '4x3' | '1x1',
): string | undefined {
	const actual = srcImagen(datos);
	if (!actual) return undefined;
	if (/(?:^|\/)(?:16x9|4x3|1x1)\.webp(?:$|\?)/.test(actual)) {
		return actual.replace(/(?:16x9|4x3|1x1)\.webp/, `${variante}.webp`);
	}
	return actual;
}

export const NOTAS_DESTACADAS_PORTADA = 3;
export const TARJETAS_POR_PAGINA = 12;
export const NOTAS_ULTIMA_HORA = 8;

export function ordenarPortada<T extends { data: Pick<DatosNoticia, 'publicado'> & { destacada?: boolean } }>(notas: T[]): T[] {
	const ordenadas = ordenarPorPublicacion(notas);
	const indice = ordenadas.findIndex((nota) => nota.data.destacada === true);
	if (indice <= 0) return ordenadas;
	const destacada = ordenadas[indice]!;
	return [destacada, ...ordenadas.filter((_, i) => i !== indice)];
}

export function rutaPortadaNoticias(pagina = 1): string {
	return pagina <= 1 ? RUTA_PORTADA : `/noticias/pagina/${pagina}/`;
}

export function tituloPortadaNoticias(pagina = 1): string {
	return pagina <= 1
		? 'Noticias docentes de Argentina | Aulita'
		: `Noticias docentes de Argentina — página ${pagina} | Aulita`;
}

export function totalPaginasPortada(totalNotas: number): number {
	const cupoPrimera = NOTAS_DESTACADAS_PORTADA + TARJETAS_POR_PAGINA;
	if (totalNotas <= cupoPrimera) return 1;
	return 1 + Math.ceil((totalNotas - cupoPrimera) / TARJETAS_POR_PAGINA);
}

export interface RecortePortada<T> {
	destacadas: T[];
	tarjetas: T[];
	ultimaHora: T[];
	pagina: number;
	totalPaginas: number;
	anterior?: string;
	siguiente?: string;
}

export function recortePortada<T extends { data: Pick<DatosNoticia, 'publicado'> }>(
	notas: T[],
	pagina = 1,
): RecortePortada<T> {
	const ordenadas = ordenarPortada(notas);
	const totalPaginas = totalPaginasPortada(ordenadas.length);
	const paginaSegura = Math.min(Math.max(1, pagina), Math.max(1, totalPaginas));
	const ultimaHora = ordenarPorPublicacion(notas).slice(0, NOTAS_ULTIMA_HORA);
	if (paginaSegura <= 1) {
		return {
			destacadas: ordenadas.slice(0, NOTAS_DESTACADAS_PORTADA),
			tarjetas: ordenadas.slice(NOTAS_DESTACADAS_PORTADA, NOTAS_DESTACADAS_PORTADA + TARJETAS_POR_PAGINA),
			ultimaHora,
			pagina: 1,
			totalPaginas,
			siguiente: totalPaginas > 1 ? rutaPortadaNoticias(2) : undefined,
		};
	}
	const inicio = NOTAS_DESTACADAS_PORTADA + TARJETAS_POR_PAGINA + (paginaSegura - 2) * TARJETAS_POR_PAGINA;
	return {
		destacadas: [],
		tarjetas: ordenadas.slice(inicio, inicio + TARJETAS_POR_PAGINA),
		ultimaHora,
		pagina: paginaSegura,
		totalPaginas,
		anterior: rutaPortadaNoticias(paginaSegura - 1),
		siguiente: paginaSegura < totalPaginas ? rutaPortadaNoticias(paginaSegura + 1) : undefined,
	};
}

export function notasEnPaginaPortada<T extends { data: Pick<DatosNoticia, 'publicado'> }>(notas: T[], pagina = 1): T[] {
	const recorte = recortePortada(notas, pagina);
	return [...recorte.destacadas, ...recorte.tarjetas];
}

export function carpetaImagenes(slug: string): string {
	return `/noticias/${slug}`;
}

export function variantesImagen(slug: string): VarianteImagen[] {
	const base = carpetaImagenes(slug);
	return [
		{ src: `${base}/16x9.webp`, ancho: 1600, alto: 900, recorte: '16:9' },
		{ src: `${base}/4x3.webp`, ancho: 1200, alto: 900, recorte: '4:3' },
		{ src: `${base}/1x1.webp`, ancho: 1200, alto: 1200, recorte: '1:1' },
	];
}

export function imagenOg(datos: Pick<DatosNoticia, 'slug' | 'imagen'>): string {
	return srcImagen(datos) ?? '/og/home.svg';
}

export function enlacesRelacionados(datos: Pick<DatosNoticia, 'categoria' | 'jurisdiccion'>): { href: string; label: string }[] {
	if (datos.categoria === 'Calendario') {
		const enlaces = [{ href: '/calendario-escolar-2027/', label: 'Calendario escolar 2027' }];
		if (datos.jurisdiccion !== 'Nacional') {
			enlaces.push({
				href: `/calendario-escolar-2027/${slugJurisdiccion(datos.jurisdiccion)}/`,
				label: `Calendario escolar 2027 de ${datos.jurisdiccion}`,
			});
		}
		return enlaces;
	}
	return [
		{ href: '/planificador-docente-2027/', label: 'Planificador docente 2027' },
		{ href: '/agenda-docente-2027/', label: 'Agenda docente 2027' },
	];
}

export function enVentanaNews(publicado: string, ahora = new Date(), horas = 48): boolean {
	const publicadoMs = Date.parse(publicado);
	if (Number.isNaN(publicadoMs)) return false;
	const delta = ahora.getTime() - publicadoMs;
	return delta >= 0 && delta <= horas * 60 * 60 * 1000;
}

export function xmlEscape(valor: string): string {
	return valor
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

export function newsSitemapXml(
	notas: { data: Pick<DatosNoticia, 'titulo' | 'publicado' | 'jurisdiccion' | 'slug'> }[],
	ahora = new Date(),
): string {
	const recientes = ordenarPorPublicacion(notas.filter((nota) => nota.data.publicado && enVentanaNews(nota.data.publicado, ahora)));
	const urls = recientes
		.map((nota) => {
			const loc = urlAbsoluta(rutaNota(nota.data));
			return `  <url>
    <loc>${xmlEscape(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>Aulita</news:name>
        <news:language>es</news:language>
      </news:publication>
      <news:publication_date>${xmlEscape(nota.data.publicado!)}</news:publication_date>
      <news:title>${xmlEscape(nota.data.titulo)}</news:title>
    </news:news>
  </url>`;
		})
		.join('\n');
	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;
}

export function rssXml(notas: { data: DatosNoticia }[], ahora = new Date()): string {
	const items = ordenarPorPublicacion(notas)
		.map((nota) => {
			const url = urlAbsoluta(rutaNota(nota.data));
			return `    <item>
      <title>${xmlEscape(nota.data.titulo)}</title>
      <link>${xmlEscape(url)}</link>
      <guid isPermaLink="true">${xmlEscape(url)}</guid>
      <pubDate>${new Date(nota.data.publicado!).toUTCString()}</pubDate>
      <description>${xmlEscape(nota.data.bajada)}</description>
      <category>${xmlEscape(nota.data.categoria)}</category>
    </item>`;
		})
		.join('\n');
	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Noticias docentes de Argentina | Aulita</title>
    <link>${SITIO}/noticias/</link>
    <description>Notas de la Redacción Aulita sobre paritarias, calendario, concursos, anuncios y formación docente.</description>
    <language>es-AR</language>
    <lastBuildDate>${ahora.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

export function jsonLdNota(datos: DatosNoticia, imagenes: string[]): Record<string, unknown> {
	const url = urlAbsoluta(rutaNota(datos));
	const publicado = datos.publicado!;
	const modificado = datos.actualizado || publicado;
	const article: Record<string, unknown> = {
		'@type': 'NewsArticle',
		headline: datos.titulo,
		description: descripcionSeo(datos),
		datePublished: publicado,
		dateModified: modificado,
		inLanguage: 'es-AR',
		articleSection: datos.categoria,
		mainEntityOfPage: url,
		url,
		author: {
			'@type': 'Organization',
			name: datos.autor || AUTOR_REDACCION,
			url: urlAbsoluta(RUTA_REDACCION),
		},
		publisher: {
			'@type': 'Organization',
			name: 'Aulita',
			url: `${SITIO}/`,
			logo: {
				'@type': 'ImageObject',
				url: `${SITIO}/favicon.svg`,
			},
		},
	};
	if (imagenes.length > 0) article.image = imagenes;
	return {
		'@context': 'https://schema.org',
		'@graph': [
			article,
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
					{ '@type': 'ListItem', position: 2, name: 'Noticias', item: `${SITIO}/noticias/` },
					{ '@type': 'ListItem', position: 3, name: datos.titulo, item: url },
				],
			},
		],
	};
}

export function jsonLdPortada(notas: { data: DatosNoticia }[], pagina = 1): Record<string, unknown> {
	const url = urlAbsoluta(rutaPortadaNoticias(pagina));
	const nombre = pagina <= 1 ? 'Noticias docentes de Argentina' : `Noticias docentes de Argentina — página ${pagina}`;
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'CollectionPage',
				name: nombre,
				url,
				inLanguage: 'es-AR',
				isPartOf: { '@id': `${SITIO}/#website` },
				publisher: { '@id': `${SITIO}/#organization` },
			},
			{
				'@type': 'ItemList',
				name: nombre,
				numberOfItems: notas.length,
				itemListElement: notas.map((nota, indice) => ({
					'@type': 'ListItem',
					position: indice + 1,
					name: nota.data.titulo,
					url: urlAbsoluta(rutaNota(nota.data)),
				})),
			},
		],
	};
}
