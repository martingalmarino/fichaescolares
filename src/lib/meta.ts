import { calendarios, type Jurisdiccion } from '../data/calendario-escolar';
import { seoAgenda, seoAsistencia, seoPlanificacion, seoPlanificador } from '../data/planificador-contenido';
import type { Efemeride } from '../data/efemerides';
import { efemerides } from '../data/efemerides';
import type { Lamina } from '../data/laminas';
import { publicadas } from '../data/laminas';
import { HUB_TARJETAS, TARJETAS, type SetTarjetas } from '../data/tarjetas';
import { mapas, nombreTipo, type MapaIgn } from '../data/mapas';
import { seoMapa } from '../data/seo-mapas';
import { provincias, type Provincia } from '../data/provincias';
import { MESES_SLUG, efemeridesDelMes, fechaArgentina, mesDeSlug, pascua, proximaOcurrencia, slugDeMes } from './calendario';

export const MAX_TITULO = 60;
export const MIN_DESCRIPCION = 140;
export const MAX_DESCRIPCION = 160;

export interface MetaPagina {
	ruta: string;
	title: string;
	description: string;
	/** La 404 no se reescribe: no entra en el mínimo de la descripción. */
	flexible?: boolean;
	/** Estas páginas usan el title del documento, aunque pase de 60 caracteres. */
	tituloLibre?: boolean;
	/** Estas páginas usan la description pedida, aunque pase de 160 caracteres. */
	descripcionLibre?: boolean;
}

const MESES_MIN = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export function mesMinuscula(mes: number): string {
	return MESES_MIN[mes - 1] ?? '';
}

const RELLENOS = [
	' Para el aula.',
	' Para docentes y familias.',
	' Para docentes y familias, en el aula.',
	' Para docentes y familias, listas para el aula.',
	' Para docentes y familias. Sugerido para la escuela primaria.',
	' Para docentes y familias. Sugerido para imprimir en la escuela primaria.',
];

function encajar(variantes: string[]): string {
	const validas = variantes.filter((texto) => texto.length > 0 && texto.length <= MAX_DESCRIPCION);
	const base = validas.sort((a, b) => b.length - a.length)[0] ?? variantes[variantes.length - 1] ?? '';
	if (base.length >= MIN_DESCRIPCION && base.length <= MAX_DESCRIPCION) return base;
	if (base.length > MAX_DESCRIPCION) return base;
	const suma = RELLENOS.map((relleno) => `${base}${relleno}`).find((texto) => texto.length >= MIN_DESCRIPCION && texto.length <= MAX_DESCRIPCION);
	return suma ?? `${base}${RELLENOS[RELLENOS.length - 1]}`;
}

function dentro(texto: string, tope: number): boolean {
	return texto.length <= tope;
}

export const metaEstaticas = {
	sopa: {
		ruta: '/sopa-de-letras/',
		title: 'Sopa de letras de efemérides para imprimir gratis | Aulita',
		description:
			'Armá sopas de letras de efemérides argentinas para imprimir gratis en A4. Elegí la fecha y la dificultad, sumá la solución y guardala como PDF sin registro.',
	},
	crucigrama: {
		ruta: '/crucigrama-proceres/',
		title: 'Crucigrama de próceres argentinos para imprimir | Aulita',
		description:
			'Generá un crucigrama de próceres argentinos con pistas y solución, listo para imprimir gratis en A4. Ideal para actos patrios y repaso en primaria.',
	},
	caligrafia: {
		ruta: '/caligrafia/',
		title: 'Hojas de caligrafía para imprimir gratis (A4) | Aulita',
		description:
			'Generá hojas de caligrafía en cursiva o imprenta con renglones escolares y frases propias o de efemérides. Gratis, en A4 y listas para imprimir.',
	},
	calificacion: {
		ruta: '/como-se-califica-en-primaria/',
		title: 'Cómo se califica en primaria en Argentina | Aulita',
		description:
			'No hay una escala nacional: cada provincia define sus notas. Mirá con cuánto se aprueba en primaria, si la escala es conceptual o numérica, y la norma vigente.',
	},
	calificacionBuenosAires: {
		ruta: '/como-se-califica-en-primaria/provincia-de-buenos-aires/',
		title: 'Notas de primaria en Provincia de Buenos Aires | Aulita',
		description:
			'En primaria bonaerense, el 1.º ciclo usa conceptos y desde 4.º se califica del 1 al 10. Se aprueba con 7. Te explicamos el boletín y los trimestres.',
	},
	calificacionCaba: {
		ruta: '/como-se-califica-en-primaria/caba/',
		title: 'Nueva escala del boletín de primaria en CABA | Aulita',
		description:
			'Desde 2025, las primarias porteñas califican con Destacado, Avanzado, Alcanzado, En proceso y No alcanzó. Qué número equivale a cada uno y con cuál se aprueba.',
	},
	calculadoraPromedio: {
		ruta: '/calculadora-promedio-primaria/',
		title: 'Promedio de primaria: ¿aprobó con 6 o con 7? | Aulita',
		description:
			'Cargá las notas, elegí la provincia y mirá el promedio y si aprueba según la escala vigente. En Mendoza el promedio no se redondea a un entero.',
	},
	repitePrimerGrado: {
		ruta: '/como-se-califica-en-primaria/se-repite-primer-grado/',
		title: '¿Se repite primer grado en Argentina? | Aulita',
		description:
			'En Argentina, 1.º y 2.º grado forman una unidad pedagógica y no se repite primer grado. Qué dice la Res. CFE 174/12 y cómo se cierra en 2.º.',
	},
	leerBoletin: {
		ruta: '/como-se-califica-en-primaria/como-leer-el-boletin/',
		title: 'Cómo leer el boletín de primaria en Argentina | Aulita',
		description:
			'Qué significa cada concepto del boletín de primaria en CABA y en la Provincia de Buenos Aires, y qué quiere decir En proceso según cada norma.',
	},
	etiquetas: {
		ruta: '/etiquetas-escolares/',
		title: 'Etiquetas escolares para imprimir con nombre | Aulita',
		description:
			'Creá etiquetas para cuadernos, carpetas y útiles con el nombre de tu hijo. Elegís diseño y tamaño y la imprimís en A4. Los datos quedan en tu compu.',
	},
	etiquetasCuadernos: {
		ruta: '/etiquetas-escolares/cuadernos/',
		title: 'Etiquetas para cuadernos con nombre y materia | Aulita',
		description:
			'Etiquetas para cuadernos y carpetas con nombre, grado y materia. Generá una por materia y la imprimís en hoja A4. Los datos no salen de tu compu.',
	},
	etiquetasUtiles: {
		ruta: '/etiquetas-escolares/utiles/',
		title: 'Etiquetas para lápices, fibras y cartuchera | Aulita',
		description:
			'Etiquetas chiquitas con el nombre para marcar lápices, fibras, tijera y cartuchera. Imprimí una hoja A4 con 48 etiquetas. Los datos quedan en tu compu.',
	},
	tablas: {
		ruta: '/tablas-y-operaciones/',
		title: 'Fichas de cuentas y tablas para imprimir gratis | Aulita',
		description:
			'Generá fichas de sumas, restas, multiplicaciones y divisiones con hoja de respuestas. Elegí la dificultad e imprimilas gratis en A4 para primaria.',
	},
	guia: {
		ruta: '/guia-para-el-aula/',
		title: 'Guía para usar imprimibles en el aula | Aulita',
		description:
			'Ideas para combinar sopas de letras, crucigramas, caligrafía, láminas y cuentas en una semana patria, con adaptaciones por grado y consejos para ahorrar tinta.',
	},
	planificador: {
		ruta: seoPlanificador.ruta,
		title: seoPlanificador.title,
		description: seoPlanificador.description,
		tituloLibre: true,
	},
	agenda: {
		ruta: seoAgenda.ruta,
		title: seoAgenda.title,
		description: seoAgenda.description,
	},
	planificacion: {
		ruta: seoPlanificacion.ruta,
		title: seoPlanificacion.title,
		description: seoPlanificacion.description,
		tituloLibre: true,
	},
	asistencia: {
		ruta: seoAsistencia.ruta,
		title: seoAsistencia.title,
		description: seoAsistencia.description,
		tituloLibre: true,
	},
	acerca: {
		ruta: '/acerca/',
		title: 'Acerca de Aulita: material escolar argentino',
		description:
			'Quiénes hacen Aulita, para quién es, de qué fuentes oficiales salen las efemérides y los mapas, y qué cosas el sitio no promete. Para docentes y familias.',
	},
	contacto: {
		ruta: '/contacto/',
		title: 'Contacto | Aulita',
		description:
			'Escribinos para avisar un error en una efeméride o un mapa, sugerir una ficha nueva o hacer una consulta sobre Aulita. Respondemos a docentes y familias.',
	},
	creditos: {
		ruta: '/creditos/',
		title: 'Créditos y licencias | Aulita',
		description:
			'Fuentes de letra con licencia SIL OFL, mapas del Instituto Geográfico Nacional (CC BY-SA 4.0) y el origen de los datos y dibujos que usa Aulita.',
	},
	privacidad: {
		ruta: '/privacidad/',
		title: 'Política de privacidad | Aulita',
		description:
			'Cómo usa Aulita las cookies, Google Analytics y la publicidad, y tus derechos según la Ley 25.326. El sitio es para adultos, no para menores de 13 años.',
	},
	terminos: {
		ruta: '/terminos/',
		title: 'Términos de uso | Aulita',
		description:
			'Condiciones de uso de Aulita: fichas escolares gratis para uso educativo, mapas del IGN con licencia CC BY-SA 4.0, sin garantías y cómo contactarnos.',
	},
	cookies: {
		ruta: '/cookies/',
		title: 'Política de cookies | Aulita',
		description:
			'Qué cookies y datos locales usa Aulita: preferencias del navegador, Google Analytics con tu consentimiento y anuncios de Google cuando estén activos.',
	},
	noEncontrada: {
		ruta: '/404/',
		title: 'Página no encontrada | Aulita',
		description: 'Esa dirección no existe en Aulita.',
		flexible: true,
	},
} as const satisfies Record<string, MetaPagina>;

export function metaCalendario(anio: number): MetaPagina {
	return {
		ruta: '/efemerides/',
		title: `Calendario de efemérides ${anio} de Argentina | Aulita`,
		description: `Efemérides argentinas ${anio} mes por mes: feriados, actos escolares y fechas patrias con las fechas móviles resueltas. Con fichas para imprimir gratis.`,
	};
}

export function metaMapasIndice(): MetaPagina {
	return {
		ruta: '/mapas/',
		title: 'Mapas escolares de Argentina para imprimir | Aulita',
		description:
			'Mapas oficiales del IGN para imprimir gratis en A4 y A3: Argentina bicontinental, provincias, América y planisferios, en versión política, física y muda.',
	};
}

export function metaMapasProvincias(): MetaPagina {
	return {
		ruta: '/mapas/provincias/',
		title: 'Mapas de las provincias argentinas para imprimir | Aulita',
		description:
			'Mapas de las 24 provincias argentinas para imprimir gratis en A4: políticos con departamentos, físicos, mudos y satelitales. Fuente oficial: IGN.',
	};
}

export function metaTarjetasIndice(): MetaPagina {
	return {
		ruta: '/tarjetas-educativas/',
		title: HUB_TARJETAS.title,
		description: HUB_TARJETAS.description,
		tituloLibre: HUB_TARJETAS.title.length > MAX_TITULO,
		descripcionLibre: HUB_TARJETAS.description.length > MAX_DESCRIPCION,
	};
}

export function metaTarjeta(set: SetTarjetas): MetaPagina {
	return {
		ruta: `/tarjetas-educativas/${set.slug}/`,
		title: set.title,
		description: set.description,
		tituloLibre: set.title.length > MAX_TITULO,
		descripcionLibre: set.description.length > MAX_DESCRIPCION,
	};
}

export function metaLaminasIndice(): MetaPagina {
	return {
		ruta: '/laminas/',
		title: 'Láminas patrias para colorear e imprimir gratis | Aulita',
		description:
			'Dibujos patrios para colorear e imprimir gratis en A4: escarapela, bandera, Sol de Mayo, granaderos y personajes coloniales para el 25 de Mayo y el 9 de Julio.',
	};
}

export function metaProvinciasIndice(): MetaPagina {
	return {
		ruta: '/provincias/',
		title: 'Fichas de las provincias argentinas para imprimir | Aulita',
		description:
			'Fichas de las 23 provincias y la Ciudad de Buenos Aires para imprimir gratis en A4: silueta para colorear, capital y datos para completar en clase.',
	};
}

function fechaCorta(dia: number, mes: number): string {
	return `${dia} de ${mesMinuscula(mes)}`;
}

function fechaLarga(dia: number, mes: number, anio: number): string {
	return `${dia} de ${mesMinuscula(mes)} de ${anio}`;
}

function sumarDias(anio: number, mes: number, dia: number, delta: number): { dia: number; mes: number } {
	const fecha = new Date(Date.UTC(anio, mes - 1, dia + delta));
	return { dia: fecha.getUTCDate(), mes: fecha.getUTCMonth() + 1 };
}

function tituloConTope(bases: string[], fecha: string | null): string {
	const candidatos: string[] = [];
	for (const base of bases) {
		if (fecha) {
			candidatos.push(`${base}: ${fecha} | Efemérides | Aulita`);
			candidatos.push(`${base}: ${fecha} | Aulita`);
		}
		candidatos.push(`${base} | Aulita`);
	}
	return candidatos.find((texto) => dentro(texto, MAX_TITULO)) ?? candidatos[candidatos.length - 1] ?? 'Efemérides | Aulita';
}

function carnaval(anio: number): { title: string; cuando: string } {
	const domingo = pascua(anio);
	const martes = sumarDias(anio, domingo.mes, domingo.dia, -47);
	const lunes = sumarDias(anio, domingo.mes, domingo.dia, -48);
	const cuando =
		lunes.mes === martes.mes
			? `lunes ${lunes.dia} y martes ${martes.dia} de ${mesMinuscula(martes.mes)}`
			: `lunes ${lunes.dia} de ${mesMinuscula(lunes.mes)} y martes ${martes.dia} de ${mesMinuscula(martes.mes)}`;
	return { title: `Carnaval ${anio}: ${cuando} | Aulita`, cuando };
}

export function metaEfemeride(fecha: Efemeride, desde = new Date()): MetaPagina {
	const proxima = proximaOcurrencia(fecha, desde);
	if (fecha.slug === 'carnaval' && proxima) {
		const datos = carnaval(proxima.anio);
		const description = encajar([
			`Carnaval, ${datos.cuando} de ${proxima.anio}, feriado nacional: qué se conmemora, su origen y fichas para imprimir gratis para el acto escolar.`,
			`Carnaval, ${datos.cuando} de ${proxima.anio}, feriado nacional: qué se conmemora y fichas para imprimir gratis.`,
			`Carnaval ${proxima.anio}, ${datos.cuando}, feriado nacional. Fichas para imprimir gratis en A4 para el acto escolar.`,
		]);
		return { ruta: `/efemerides/${fecha.slug}/`, title: datos.title, description };
	}

	const fechaTexto =
		fecha.dia != null && fecha.mes != null
			? fechaCorta(fecha.dia, fecha.mes)
			: proxima
				? fechaLarga(proxima.dia, proxima.mes, proxima.anio)
				: null;
	const sinParentesis = fecha.nombre.replace(/\s*\([^)]*\)/g, '').replace(/\s+–.+$/, '').trim();
	const bases = [fecha.nombre];
	if (sinParentesis && sinParentesis !== fecha.nombre) bases.push(sinParentesis);
	if (fecha.titulo && !bases.includes(fecha.titulo)) bases.push(fecha.titulo);
	const title = tituloConTope(bases, fechaTexto);
	const marca = fecha.feriado.es ? ', feriado nacional' : '';
	const cuando = fechaTexto ?? 'fecha del calendario escolar';
	const nombre = fecha.titulo.length < fecha.nombre.length ? fecha.titulo : fecha.nombre;
	const description = encajar([
		`${fecha.nombre}, ${cuando}${marca}: qué se conmemora, su origen y fichas y láminas para imprimir gratis para el acto escolar.`,
		`${fecha.nombre}, ${cuando}${marca}: qué se conmemora, su origen y fichas para imprimir gratis para el acto escolar.`,
		`${fecha.nombre}, ${cuando}${marca}: qué se conmemora, su origen y fichas para imprimir gratis.`,
		`${nombre}, ${cuando}${marca}: qué se conmemora y fichas para imprimir gratis en A4.`,
		`${nombre}, ${cuando}${marca}: fichas para imprimir gratis en A4 para el acto escolar.`,
		`${nombre}${marca}: qué se conmemora y fichas para imprimir gratis en A4.`,
	]);
	return { ruta: `/efemerides/${fecha.slug}/`, title, description };
}

function nombresMes(fechas: Efemeride[], cantidad: number, corto = false): string[] {
	const feriados = fechas.filter((fecha) => fecha.tipo === 'feriado');
	const pool = feriados.length > 0 ? feriados : fechas;
	return pool.slice(0, cantidad).map((fecha) => (corto || fecha.nombre.length > 48 ? fecha.titulo || fecha.nombre : fecha.nombre));
}

export function metaMes(mes: number, anio: number, fechas: Efemeride[]): MetaPagina {
	const nombre = mesMinuscula(mes);
	const una = nombresMes(fechas, 1, true)[0];
	const dos = nombresMes(fechas, 2, true);
	const variantes = [
		dos.length >= 2
			? `Efemérides de ${nombre} ${anio}: ${fechas.length} fechas del calendario escolar argentino, con ${dos[0]} y ${dos[1]}, y fichas para imprimir gratis.`
			: '',
		una
			? `Efemérides de ${nombre} ${anio}: ${fechas.length} fechas del calendario escolar argentino, con ${una}, y fichas para imprimir gratis.`
			: '',
		`Efemérides de ${nombre} ${anio}: ${fechas.length} fechas del calendario escolar argentino y fichas para imprimir gratis en A4.`,
	].filter(Boolean);
	return {
		ruta: `/efemerides/${MESES_SLUG[mes - 1]}/`,
		title: `Efemérides de ${nombre} ${anio} en Argentina | Aulita`,
		description: encajar(variantes),
	};
}

export function introMes(mes: number, anio: number, fechas: Efemeride[], anterior: number, siguiente: number): string {
	const destacadas = nombresMes(fechas, 2);
	const frase =
		destacadas.length >= 2
			? `Entre las fechas que más se trabajan en el aula están ${destacadas[0]} y ${destacadas[1]}.`
			: destacadas.length === 1
				? `Entre las fechas que más se trabajan en el aula está ${destacadas[0]}.`
				: 'Reúne feriados, actos escolares y conmemoraciones.';
	return `Estas son las efemérides de ${mesMinuscula(mes)} ${anio} en Argentina: ${fechas.length} fechas del calendario escolar, entre feriados nacionales, actos escolares y días internacionales. ${frase} Las fechas móviles ya vienen calculadas para ${anio}. Cada efeméride tiene su ficha con qué se conmemora, la norma que la establece cuando existe y recursos para imprimir gratis en A4, como sopas de letras, crucigramas y láminas para colorear. Para ver el año completo, entrá al <a class="text-celeste underline" href="/efemerides/">calendario de efemérides</a>. El mes anterior es <a class="text-celeste underline" href="/efemerides/${slugDeMes(anterior)}/">${mesMinuscula(anterior)}</a> y el siguiente es <a class="text-celeste underline" href="/efemerides/${slugDeMes(siguiente)}/">${mesMinuscula(siguiente)}</a>.`;
}

function tituloHasta(completo: string, recortes: Array<(texto: string) => string>): string {
	let titulo = completo;
	for (const recorte of recortes) {
		if (dentro(titulo, MAX_TITULO)) return titulo;
		titulo = recorte(titulo);
	}
	return titulo;
}

const TIPOS_EN_TITULO: Record<string, string[]> = {
	politico: ['polític', 'politic'],
	fisico: ['físic', 'fisic'],
	mudo: ['mudo'],
	satelital: ['satelital'],
	tematico: ['temátic', 'tematic'],
	'fisico-politico': ['físico-polític', 'fisico-politic'],
	'carta-topografica': ['topográf', 'topograf'],
};

function tipoYaEsta(titulo: string, tipo: string): boolean {
	const normal = titulo.toLocaleLowerCase('es-AR');
	if (tipo === 'fisico' && /físico-pol|fisico-pol/.test(normal)) return false;
	return (TIPOS_EN_TITULO[tipo] ?? []).some((pista) => normal.includes(pista));
}

export function metaMapa(mapa: MapaIgn): MetaPagina {
	const seo = seoMapa(mapa.slug);
	if (seo) return { ruta: `/mapas/${mapa.slug}/`, title: seo.title, description: seo.description };
	const title = tituloHasta(`${mapa.titulo} para imprimir | Mapas IGN | Aulita`, [
		(texto) => texto.replace(' | Mapas IGN', ''),
		(texto) => texto.replace(' para imprimir', ''),
		(texto) => texto.replaceAll('Tierra del Fuego, Antártida e Islas del Atlántico Sur', 'Tierra del Fuego'),
		(texto) => texto.replaceAll('Ciudad Autónoma de Buenos Aires', 'Ciudad de Buenos Aires'),
		(texto) => texto.replace(/ \([^)]*\)/g, ''),
		(texto) => texto.replace(' con departamentos', '').replace(' con comunas', '').replace(' con partidos', ''),
		(texto) => texto.replace('físico-político de ', ''),
	]);
	const titulo = mapa.titulo.charAt(0).toLocaleLowerCase('es-AR') + mapa.titulo.slice(1);
	const femenino = /^(imagen|carta)\b/i.test(mapa.titulo);
	const articulo = femenino ? 'la' : 'el';
	const listo = femenino ? 'lista' : 'listo';
	const archivo = mapa.pdf ? `PDF ${mapa.tamano}` : 'JPG';
	const tipo = tipoYaEsta(mapa.titulo, mapa.tipo) ? '' : `${nombreTipo(mapa.tipo)}, `;
	const description = encajar([
		`Descargá gratis ${articulo} ${titulo} del IGN en ${archivo}, ${listo} para imprimir. ${tipo}Sugerido para ${mapa.gradoSugerido}. Licencia CC BY-SA 4.0.`,
		`Descargá gratis ${articulo} ${titulo} del IGN en ${archivo}, ${listo} para imprimir. Sugerido para ${mapa.gradoSugerido}. Licencia CC BY-SA 4.0.`,
		`Descargá gratis ${articulo} ${titulo} del IGN en ${archivo}. Sugerido para ${mapa.gradoSugerido}. Licencia CC BY-SA 4.0.`,
		`Descargá gratis ${articulo} ${titulo} del IGN en ${archivo}. Licencia CC BY-SA 4.0.`,
	]);
	return { ruta: `/mapas/${mapa.slug}/`, title, description };
}

function actoDeLamina(lamina: Lamina): { dia: number; mes: number } | null {
	const vinculadas = efemerides.filter((fecha) => fecha.laminas.includes(lamina.slug) && fecha.dia != null && fecha.mes != null);
	const preferida = lamina.efemerides
		.map((texto) => texto.toLocaleLowerCase('es-AR'))
		.map((texto) => vinculadas.find((fecha) => fechaCorta(fecha.dia ?? 0, fecha.mes ?? 0) === texto))
		.find((fecha) => fecha);
	const fecha = preferida ?? vinculadas[0];
	if (!fecha?.dia || !fecha.mes) return null;
	return { dia: fecha.dia, mes: fecha.mes };
}

export function metaLamina(lamina: Lamina): MetaPagina {
	const base = lamina.alt.replace(/,?\s*dibujo lineal para colorear$/i, '').replace(/,?\s*para colorear$/i, '').trim();
	const acto = actoDeLamina(lamina);
	const cierre = acto ? ` Ideal para actos escolares del ${fechaCorta(acto.dia, acto.mes)}.` : ' Ideal para actos escolares.';
	const description = encajar([
		`${base}: lámina patria para colorear e imprimir gratis en A4, en trazo negro.${cierre}`,
		`${base}: lámina para colorear e imprimir gratis en A4, en trazo negro.${cierre}`,
		`${base}: lámina para colorear e imprimir gratis en A4.${cierre}`,
		`${base}: lámina para colorear e imprimir gratis en A4.`,
	]);
	const largo = `${lamina.titulo} para colorear e imprimir | Aulita`;
	const title = dentro(largo, MAX_TITULO) ? largo : `${lamina.titulo} para colorear | Aulita`;
	return { ruta: `/laminas/${lamina.slug}/`, title, description };
}

function esCaba(provincia: Provincia): boolean {
	return provincia.slug === 'caba' || provincia.nombre.startsWith('Ciudad Autónoma');
}

function nombreProvinciaCorto(provincia: Provincia): string {
	if (esCaba(provincia)) return 'Ciudad de Buenos Aires';
	if (provincia.nombre.startsWith('Tierra del Fuego')) return 'Tierra del Fuego';
	return provincia.nombre;
}

export function metaProvincia(provincia: Provincia, tieneMapa: boolean): MetaPagina {
	const nombre = nombreProvinciaCorto(provincia);
	const title = provincia.nombre.startsWith('Tierra del Fuego')
		? 'Tierra del Fuego: ficha de la provincia | Aulita'
		: tituloHasta(`Provincia de ${nombre}: ficha para imprimir | Aulita`, [(texto) => texto.replace('Provincia de ', '')]);
	const mapa = tieneMapa ? ' Con mapa del IGN.' : '';
	const region = provincia.region ? `, región ${provincia.region}` : '';
	const description = esCaba(provincia)
		? encajar([
				`Ficha de la Ciudad de Buenos Aires para imprimir gratis en A4: silueta para colorear y datos para completar en clase.${mapa}`,
				`Ficha de la Ciudad de Buenos Aires para imprimir gratis en A4: silueta para colorear y datos para completar en clase.`,
			])
		: encajar([
				`Ficha de ${nombre} para imprimir gratis en A4: silueta para colorear${provincia.capital ? `, capital (${provincia.capital})` : ''}${region}, y datos para completar en clase.${mapa}`,
				`Ficha de ${nombre} para imprimir gratis en A4: silueta para colorear${provincia.capital ? `, capital (${provincia.capital})` : ''}, y datos para completar en clase.${mapa}`,
				`Ficha de ${nombre} para imprimir gratis en A4: silueta para colorear y datos para completar en clase.${mapa}`,
			]);
	return { ruta: `/provincias/${provincia.slug}/`, title, description };
}

export function contarPalabras(html: string): number {
	return html
		.replace(/<[^>]+>/g, ' ')
		.trim()
		.split(/\s+/)
		.filter(Boolean).length;
}

export function htmlProvincia(provincia: Provincia, tieneMapa: boolean): string {
	const apertura = esCaba(provincia)
		? 'La Ciudad de Buenos Aires es la capital de la Argentina.'
		: `La provincia de ${provincia.nombre}${provincia.capital ? ` tiene como capital ${provincia.capital}` : ''}.`;
	const region = provincia.region ? `Está en la región ${provincia.region}.` : '';
	const cifras = `Tiene una superficie de ${provincia.superficie} y una población de ${provincia.poblacion}.`;
	const ficha = 'Esta ficha para imprimir trae su silueta para colorear y los datos principales para completar en clase.';
	const uso = 'Se usa en 3.º y 4.º grado, cuando se estudia la provincia propia, y también para repasarla en casa.';
	const impresion = 'Se imprime gratis en A4 desde el navegador, sin registro, y se puede guardar como PDF.';
	const flor = provincia.flor ? `La flor provincial es ${provincia.flor}.` : '';
	const arbol = provincia.arbol ? `El árbol provincial es ${provincia.arbol}.` : '';
	const mapa = tieneMapa
		? 'En esta página también está el <a href="#mapas-provincia">mapa del Instituto Geográfico Nacional</a>, para imprimirlo junto con la ficha.'
		: '';
	const indice = 'Las demás fichas están en el <a href="/provincias/">índice de provincias</a>.';
	const obligatorias = [apertura, region, cifras, ficha, uso, mapa, indice].filter(Boolean);
	const opcionales = [impresion, flor, arbol].filter(Boolean);
	let partes = [...obligatorias];
	for (const extra of opcionales) {
		const siguiente = [...partes, extra];
		if (contarPalabras(siguiente.join(' ')) <= 100) partes = siguiente;
	}
	while (contarPalabras(partes.join(' ')) > 100 && partes.length > 4) partes.pop();
	return partes.join(' ');
}

export function nombreCalendario(provincia: Provincia): string {
	if (provincia.slug === 'caba') return 'CABA';
	if (provincia.nombre.startsWith('Tierra del Fuego')) return 'Tierra del Fuego';
	return provincia.nombre;
}

export function lugarCalendario(provincia: Provincia): string {
	if (provincia.slug === 'caba') return 'la Ciudad de Buenos Aires';
	if (provincia.slug === 'buenos-aires') return 'la provincia de Buenos Aires';
	return nombreCalendario(provincia);
}

export function h1CalendarioProvincia(provincia: Provincia, anio: number, jurisdiccion?: Pick<Jurisdiccion, 'estado'> & { inicio?: string | null }): string {
	const estado = jurisdiccion?.estado ?? calendarios.find((item) => item.anio === anio)?.jurisdicciones[provincia.slug]?.estado;
	if (provincia.slug === 'caba' && anio === 2027 && estado === 'oficial') return 'Agenda Educativa 2027 de CABA: inicio de clases el 1 de marzo';
	if (provincia.slug === 'caba' && anio === 2027) return 'Agenda Educativa 2027 de CABA: calendario escolar de la Ciudad';
	if (provincia.slug === 'cordoba' && anio === 2027 && estado === 'oficial') return 'Calendario escolar 2027 en Córdoba (oficial)';
	if (provincia.slug === 'mendoza' && anio === 2027) {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones.mendoza?.inicio;
		if (inicio && estado === 'oficial') return '¿Cuándo empiezan las clases en Mendoza 2027? El 1 de marzo';
		if (inicio) return '¿Cuándo empiezan las clases en Mendoza 2027?';
	}
	if (provincia.slug === 'santa-fe' && anio === 2027 && estado === 'oficial') {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones['santa-fe']?.inicio;
		if (inicio) return '¿Cuándo empiezan las clases en Santa Fe 2027? El 1 de marzo';
	}
	if (provincia.slug === 'corrientes' && anio === 2027) {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones.corrientes?.inicio;
		if (inicio) return '¿Cuándo empiezan las clases en Corrientes 2027? El 1 de marzo';
	}
	if (provincia.slug === 'entre-rios' && anio === 2027 && estado === 'oficial') return '¿Cuándo empiezan las clases en Entre Ríos 2027? El 1 de marzo';
	if (provincia.slug === 'misiones' && anio === 2027 && estado === 'oficial') return '¿Cuándo empiezan las clases en Misiones 2027? El 1 de marzo';
	if (provincia.slug === 'salta' && anio === 2027 && estado === 'oficial') return '¿Cuándo empiezan las clases en Salta 2027? El 1 de marzo';
	if (provincia.slug === 'rio-negro' && anio === 2027 && estado === 'oficial') return '¿Cuándo empiezan las clases en Río Negro 2027? El 1 de marzo';
	if (provincia.slug === 'san-luis' && anio === 2027) {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones['san-luis']?.inicio;
		if (inicio) return '¿Cuándo empiezan las clases en San Luis 2027? El 24 de febrero';
	}
	if (provincia.slug === 'jujuy' && anio === 2027) {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones.jujuy?.inicio;
		if (inicio && estado === 'oficial') return 'Calendario Escolar 2027 Jujuy: clases desde el 1/3';
		if (inicio) return '¿Cuándo empiezan las clases en Jujuy 2027? El 1 de marzo';
	}
	if (provincia.slug === 'la-pampa' && anio === 2027) {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones['la-pampa']?.inicio;
		if (inicio && estado === 'oficial') return 'Calendario Escolar 2027 La Pampa: clases desde el 1/3';
		if (inicio) return '¿Cuándo empiezan las clases en La Pampa 2027? El 1 de marzo';
	}
	if (provincia.slug === 'san-juan' && anio === 2027) {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones['san-juan']?.inicio;
		if (inicio && estado === 'oficial') return 'Calendario Escolar 2027 San Juan: clases desde el 1/3';
		if (inicio) return '¿Cuándo empiezan las clases en San Juan 2027? El 1 de marzo';
	}
	if (provincia.slug === 'la-rioja' && anio === 2027) {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones['la-rioja']?.inicio;
		if (inicio && estado === 'oficial') return 'Calendario Escolar 2027 La Rioja: clases desde el 2/3';
		if (inicio) return 'Calendario escolar 2027 de La Rioja: inicio anunciado el 2 de marzo';
	}
	if (provincia.slug === 'tucuman' && anio === 2027) {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones.tucuman?.inicio;
		if (inicio && estado === 'oficial') return 'Calendario Escolar 2027 Tucumán: clases desde el 1/3';
		if (inicio) return 'Ciclo lectivo 2027 en Tucumán: inicio de clases el 1 de marzo';
	}
	if (provincia.slug === 'neuquen' && anio === 2027 && estado === 'oficial') return 'Calendario Escolar 2027 Neuquén: clases desde el 25/2';
	if (provincia.slug === 'tierra-del-fuego' && anio === 2027 && estado === 'oficial') return 'Calendario Escolar 2027 Tierra del Fuego: clases desde el 24/2';
	if (provincia.slug === 'santiago-del-estero' && anio === 2027) {
		const inicio = jurisdiccion && 'inicio' in jurisdiccion ? jurisdiccion.inicio : calendarios.find((item) => item.anio === anio)?.jurisdicciones['santiago-del-estero']?.inicio;
		if (inicio) return 'Calendario Escolar 2027 Santiago del Estero: clases desde el 1/3';
	}
	if (provincia.slug === 'catamarca' && anio === 2027 && estado === 'oficial') return '¿Cuándo empiezan las clases en Catamarca 2027? El 1 de marzo';
	if (provincia.slug === 'chubut' && anio === 2027 && estado === 'oficial') return '¿Cuándo empiezan las clases en Chubut 2027? El 22 de febrero';
	if (provincia.slug === 'santa-cruz' && anio === 2027 && estado === 'oficial') return '¿Cuándo empiezan las clases en Santa Cruz 2027? El 1 de marzo';
	if (provincia.slug === 'chaco' && anio === 2027 && estado === 'oficial') return '¿Cuándo empiezan las clases en Chaco 2027? El 1 de marzo';
	if (provincia.slug === 'formosa' && anio === 2027 && estado === 'oficial') return '¿Cuándo empiezan las clases en Formosa 2027? El 2 de marzo';
	if (provincia.slug === 'caba') return `Calendario escolar ${anio} en la Ciudad de Buenos Aires`;
	if (provincia.slug === 'buenos-aires' && anio === 2027 && estado === 'oficial') return 'Calendario Escolar 2027 Buenos Aires: clases desde el 1/3';
	if (provincia.slug === 'buenos-aires' && anio === 2027) return 'Calendario escolar 2027 de la Provincia de Buenos Aires: inicio de clases y ciclo lectivo';
	if (provincia.slug === 'buenos-aires') return `Calendario escolar ${anio} en la provincia de Buenos Aires`;
	return `Calendario escolar ${anio} de ${nombreCalendario(provincia)}: cuándo empiezan las clases`;
}

function diaMesCorto(iso: string): string {
	const [, mes, dia] = iso.split('-').map(Number);
	return `${dia}/${mes}`;
}

function encajarCalendario(variantes: string[]): string {
	const preciso = variantes.filter((texto) => texto.length >= MIN_DESCRIPCION && texto.length <= 155).sort((a, b) => b.length - a.length)[0];
	return preciso ?? encajar(variantes);
}

export function metaCalendarioEscolar(anio: number): MetaPagina {
	const title = anio === 2027 ? 'Calendario escolar 2027 Argentina: inicio de clases' : `Calendario escolar ${anio} Argentina por provincia`;
	const calendario = calendarios.find((item) => item.anio === anio);
	const cabaOficial = calendario?.jurisdicciones.caba?.estado === 'oficial';
	const cordobaOficial = calendario?.jurisdicciones.cordoba?.estado === 'oficial';
	const mendozaOficial = calendario?.jurisdicciones.mendoza?.estado === 'oficial';
	const catamarcaOficial = calendario?.jurisdicciones.catamarca?.estado === 'oficial';
	const chubutOficial = calendario?.jurisdicciones.chubut?.estado === 'oficial';
	const santaCruzOficial = calendario?.jurisdicciones['santa-cruz']?.estado === 'oficial';
	const entreRiosOficial = calendario?.jurisdicciones['entre-rios']?.estado === 'oficial';
	const corrientesOficial = calendario?.jurisdicciones.corrientes?.estado === 'oficial';
	const sanLuisOficial = calendario?.jurisdicciones['san-luis']?.estado === 'oficial';
	const misionesOficial = calendario?.jurisdicciones.misiones?.estado === 'oficial';
	const saltaOficial = calendario?.jurisdicciones.salta?.estado === 'oficial';
	const rioNegroOficial = calendario?.jurisdicciones['rio-negro']?.estado === 'oficial';
	const santaFeOficial = calendario?.jurisdicciones['santa-fe']?.estado === 'oficial';
	const chacoOficial = calendario?.jurisdicciones.chaco?.estado === 'oficial';
	const formosaOficial = calendario?.jurisdicciones.formosa?.estado === 'oficial';
	const buenosAiresOficial = calendario?.jurisdicciones['buenos-aires']?.estado === 'oficial';
	const neuquenOficial = calendario?.jurisdicciones.neuquen?.estado === 'oficial';
	const tierraDelFuegoOficial = calendario?.jurisdicciones['tierra-del-fuego']?.estado === 'oficial';
	const tucumanOficial = calendario?.jurisdicciones.tucuman?.estado === 'oficial';
	const jujuyOficial = calendario?.jurisdicciones.jujuy?.estado === 'oficial';
	const laPampaOficial = calendario?.jurisdicciones['la-pampa']?.estado === 'oficial';
	const sanJuanOficial = calendario?.jurisdicciones['san-juan']?.estado === 'oficial';
	const laRiojaOficial = calendario?.jurisdicciones['la-rioja']?.estado === 'oficial';
	const description =
		anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial && entreRiosOficial && corrientesOficial && sanLuisOficial && misionesOficial && saltaOficial && rioNegroOficial && santaFeOficial && chacoOficial && formosaOficial && buenosAiresOficial && neuquenOficial && tierraDelFuegoOficial && tucumanOficial && jujuyOficial && laPampaOficial && sanJuanOficial && laRiojaOficial
			? 'Calendario escolar 2027: oficial en 23 de 24 jurisdicciones, incluida La Rioja (Res. 2942). Santiago del Estero sigue a confirmar el fin del ciclo.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial && entreRiosOficial && corrientesOficial && sanLuisOficial && misionesOficial && saltaOficial && rioNegroOficial && santaFeOficial && chacoOficial && formosaOficial && buenosAiresOficial && neuquenOficial && tierraDelFuegoOficial && tucumanOficial && jujuyOficial && laPampaOficial && sanJuanOficial
			? 'Calendario escolar 2027: oficial en 22 de 24 jurisdicciones, anexo CFE. Buenos Aires, Neuquén, Tucumán, Jujuy, La Pampa y San Juan ya son oficiales.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial && entreRiosOficial && corrientesOficial && sanLuisOficial && misionesOficial && saltaOficial && rioNegroOficial && santaFeOficial && chacoOficial && formosaOficial
			? '¿Cuándo empiezan las clases en 2027? Oficial en 15 de 24 provincias, incluida Formosa. CABA, Córdoba, Mendoza, Salta, San Luis y Santa Cruz también.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial && entreRiosOficial && corrientesOficial && sanLuisOficial && misionesOficial && saltaOficial && rioNegroOficial && santaFeOficial && chacoOficial
			? '¿Cuándo empiezan las clases en 2027? Oficial en 14 de 24 provincias, incluido Chaco. CABA, Córdoba, Mendoza, Salta, San Luis y Santa Cruz también.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial && entreRiosOficial && corrientesOficial && sanLuisOficial && misionesOficial && saltaOficial && rioNegroOficial && santaFeOficial
			? '¿Cuándo empiezan las clases en 2027? Oficial en 13 de 24 provincias, incluida Santa Fe. CABA, Córdoba, Mendoza, Salta, San Luis y Santa Cruz también.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial && entreRiosOficial && corrientesOficial && sanLuisOficial && misionesOficial && saltaOficial && rioNegroOficial
			? '¿Cuándo empiezan las clases en 2027? Ya es oficial en 12 de 24 provincias: CABA, Córdoba, Mendoza, Misiones, Río Negro, Salta, San Luis y Santa Cruz.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial && entreRiosOficial && corrientesOficial && sanLuisOficial && misionesOficial
			? '¿Cuándo empiezan las clases en 2027? Ya es oficial en CABA, Catamarca, Chubut, Córdoba, Corrientes, Entre Ríos, Mendoza, Misiones, San Luis y Santa Cruz.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial && entreRiosOficial && corrientesOficial && sanLuisOficial
			? '¿Cuándo empiezan las clases en 2027? CABA, Catamarca, Chubut, Córdoba, Corrientes, Entre Ríos, Mendoza, San Luis y Santa Cruz ya tienen calendario oficial.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial && entreRiosOficial && corrientesOficial
			? '¿Cuándo empiezan las clases en 2027? CABA, Catamarca, Chubut, Córdoba, Corrientes, Entre Ríos, Mendoza y Santa Cruz ya publicaron inicio, invierno y fin.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial && catamarcaOficial && chubutOficial && santaCruzOficial
			? '¿Cuándo empiezan las clases en 2027? CABA, Catamarca, Chubut, Córdoba, Mendoza y Santa Cruz ya tienen calendario oficial. Fechas de inicio, invierno y fin.'
			: anio === 2027 && cabaOficial && cordobaOficial && mendozaOficial
			? '¿Cuándo empiezan las clases en 2027? CABA, Córdoba y Mendoza publicaron el calendario oficial. Inicio, vacaciones de invierno y fin de ciclo por provincia.'
			: anio === 2027 && cabaOficial && cordobaOficial
				? '¿Cuándo empiezan las clases en 2027? CABA y Córdoba publicaron el calendario oficial. Inicio, vacaciones de invierno y fin de ciclo por provincia.'
				: anio === 2027
					? '¿Cuándo empiezan las clases en 2027? Inicio del ciclo lectivo, vacaciones de invierno y feriados por provincia. Elegí tu provincia y descargalo gratis.'
					: `Calendario escolar ${anio} de las 24 jurisdicciones: inicio de clases, vacaciones de invierno, fin del ciclo y feriados. Actualizado con fuentes oficiales.`;
	return { ruta: `/calendario-escolar-${anio}/`, title, description };
}

export function metaVacacionesInvierno(anio: number): MetaPagina {
	const calendario = calendarios.find((item) => item.anio === anio);
	const oficiales = provincias.filter((provincia) => {
		const item = calendario?.jurisdicciones[provincia.slug];
		return item?.estado === 'oficial' && item.invierno.desde && item.invierno.hasta;
	});
	const title = `Vacaciones de invierno ${anio}: fechas por provincia en Argentina`;
	let description = `¿Cuándo son las vacaciones de invierno ${anio}? Fechas del receso invernal en las 24 provincias. Actualizado.`;
	const caba = calendario?.jurisdicciones.caba;
	const cordoba = calendario?.jurisdicciones.cordoba;
	const recesoJulio = (desde: string | null | undefined, hasta: string | null | undefined) => {
		if (!desde || !hasta || !desde.startsWith(`${anio}-07-`) || !hasta.startsWith(`${anio}-07-`)) return null;
		return `${Number(desde.slice(8))} al ${Number(hasta.slice(8))} de julio`;
	};
	const recesoCaba = caba?.estado === 'oficial' ? recesoJulio(caba.invierno.desde, caba.invierno.hasta) : null;
	const recesoCordoba = cordoba?.estado === 'oficial' ? recesoJulio(cordoba.invierno.desde, cordoba.invierno.hasta) : null;
	const mendoza = calendario?.jurisdicciones.mendoza;
	const recesoMendoza = mendoza?.estado === 'oficial' ? recesoJulio(mendoza.invierno.desde, mendoza.invierno.hasta) : null;
	const catamarca = calendario?.jurisdicciones.catamarca;
	const chubut = calendario?.jurisdicciones.chubut;
	const santaCruz = calendario?.jurisdicciones['santa-cruz'];
	const recesoCatamarca = catamarca?.estado === 'oficial' ? recesoJulio(catamarca.invierno.desde, catamarca.invierno.hasta) : null;
	const recesoChubut = chubut?.estado === 'oficial' ? recesoJulio(chubut.invierno.desde, chubut.invierno.hasta) : null;
	const recesoSantaCruz = santaCruz?.estado === 'oficial' ? recesoJulio(santaCruz.invierno.desde, santaCruz.invierno.hasta) : null;
	const entreRios = calendario?.jurisdicciones['entre-rios'];
	const corrientes = calendario?.jurisdicciones.corrientes;
	const recesoEntreRios = entreRios?.estado === 'oficial' ? recesoJulio(entreRios.invierno.desde, entreRios.invierno.hasta) : null;
	const recesoCorrientes = corrientes?.estado === 'oficial' ? recesoJulio(corrientes.invierno.desde, corrientes.invierno.hasta) : null;
	const sanLuis = calendario?.jurisdicciones['san-luis'];
	const recesoSanLuis = sanLuis?.estado === 'oficial' ? recesoJulio(sanLuis.invierno.desde, sanLuis.invierno.hasta) : null;
	const misiones = calendario?.jurisdicciones.misiones;
	const recesoMisiones = misiones?.estado === 'oficial' ? recesoJulio(misiones.invierno.desde, misiones.invierno.hasta) : null;
	const salta = calendario?.jurisdicciones.salta;
	const rioNegro = calendario?.jurisdicciones['rio-negro'];
	const recesoSalta = salta?.estado === 'oficial' ? recesoJulio(salta.invierno.desde, salta.invierno.hasta) : null;
	const recesoRioNegro = rioNegro?.estado === 'oficial' ? recesoJulio(rioNegro.invierno.desde, rioNegro.invierno.hasta) : null;
	const santaFeOficial = calendario?.jurisdicciones['santa-fe'];
	const recesoSantaFe = santaFeOficial?.estado === 'oficial' ? recesoJulio(santaFeOficial.invierno.desde, santaFeOficial.invierno.hasta) : null;
	const chaco = calendario?.jurisdicciones.chaco;
	const recesoChaco = chaco?.estado === 'oficial' ? recesoJulio(chaco.invierno.desde, chaco.invierno.hasta) : null;
	const formosa = calendario?.jurisdicciones.formosa;
	const recesoFormosa = formosa?.estado === 'oficial' ? recesoJulio(formosa.invierno.desde, formosa.invierno.hasta) : null;
	const buenosAiresInvierno = calendario?.jurisdicciones['buenos-aires'];
	const neuquenInvierno = calendario?.jurisdicciones.neuquen;
	const tierraDelFuegoInvierno = calendario?.jurisdicciones['tierra-del-fuego'];
	const tucumanInvierno = calendario?.jurisdicciones.tucuman;
	const jujuyInvierno = calendario?.jurisdicciones.jujuy;
	const laPampaInvierno = calendario?.jurisdicciones['la-pampa'];
	const sanJuanInvierno = calendario?.jurisdicciones['san-juan'];
	const laRiojaInvierno = calendario?.jurisdicciones['la-rioja'];
	const recesoBuenosAires = buenosAiresInvierno?.estado === 'oficial' ? recesoJulio(buenosAiresInvierno.invierno.desde, buenosAiresInvierno.invierno.hasta) : null;
	const recesoNeuquen = neuquenInvierno?.estado === 'oficial' ? recesoJulio(neuquenInvierno.invierno.desde, neuquenInvierno.invierno.hasta) : null;
	const recesoTierraDelFuego = tierraDelFuegoInvierno?.estado === 'oficial' ? recesoJulio(tierraDelFuegoInvierno.invierno.desde, tierraDelFuegoInvierno.invierno.hasta) : null;
	const recesoTucuman = tucumanInvierno?.estado === 'oficial' ? recesoJulio(tucumanInvierno.invierno.desde, tucumanInvierno.invierno.hasta) : null;
	const recesoJujuy = jujuyInvierno?.estado === 'oficial' ? recesoJulio(jujuyInvierno.invierno.desde, jujuyInvierno.invierno.hasta) : null;
	const recesoLaPampa = laPampaInvierno?.estado === 'oficial' ? recesoJulio(laPampaInvierno.invierno.desde, laPampaInvierno.invierno.hasta) : null;
	const recesoSanJuan = sanJuanInvierno?.estado === 'oficial' ? recesoJulio(sanJuanInvierno.invierno.desde, sanJuanInvierno.invierno.hasta) : null;
	const recesoLaRioja = laRiojaInvierno?.estado === 'oficial' ? recesoJulio(laRiojaInvierno.invierno.desde, laRiojaInvierno.invierno.hasta) : null;
	const mismoRecesoCentro =
		recesoCatamarca === recesoCordoba && recesoChubut === recesoCordoba && recesoSantaCruz === recesoCordoba && recesoEntreRios === recesoCordoba && recesoCorrientes === recesoCordoba;
	if (
		recesoCaba &&
		recesoChaco === recesoCaba &&
		recesoBuenosAires === recesoCaba &&
		recesoJujuy === recesoCaba &&
		recesoCordoba &&
		recesoMendoza &&
		recesoCatamarca &&
		recesoChubut &&
		recesoSantaCruz &&
		recesoEntreRios &&
		recesoCorrientes &&
		mismoRecesoCentro &&
		recesoSanLuis === recesoCordoba &&
		recesoMisiones === recesoCordoba &&
		recesoSalta === recesoCordoba &&
		recesoRioNegro === recesoCordoba &&
		recesoSantaFe === recesoCordoba &&
		recesoFormosa === recesoCordoba &&
		recesoNeuquen === recesoCordoba &&
		recesoTucuman === recesoCordoba &&
		recesoLaPampa === recesoCordoba &&
		recesoSanJuan === recesoCordoba &&
		recesoLaRioja === recesoCordoba &&
		recesoTierraDelFuego
	) {
		description = `Vacaciones de invierno ${anio}: CABA, Buenos Aires, Chaco y Jujuy, ${recesoCaba}; Tierra del Fuego, ${recesoTierraDelFuego.replace(' de julio', '')}; Mendoza, ${recesoMendoza.replace(' de julio', '')}. Veintitrés ya confirmaron.`;
	} else if (
		recesoCaba &&
		recesoChaco === recesoCaba &&
		recesoCordoba &&
		recesoMendoza &&
		recesoCatamarca &&
		recesoChubut &&
		recesoSantaCruz &&
		recesoEntreRios &&
		recesoCorrientes &&
		mismoRecesoCentro &&
		recesoSanLuis === recesoCordoba &&
		recesoMisiones === recesoCordoba &&
		recesoSalta === recesoCordoba &&
		recesoRioNegro === recesoCordoba &&
		recesoSantaFe === recesoCordoba &&
		recesoFormosa === recesoCordoba
	) {
		description = `¿Cuándo son las vacaciones de invierno ${anio}? CABA y Chaco, ${recesoCaba}; San Luis y once provincias, ${recesoCordoba.replace(' de julio', '')}; Mendoza, ${recesoMendoza.replace(' de julio', '')}. Quince ya confirmaron.`;
	} else if (
		recesoCaba &&
		recesoChaco === recesoCaba &&
		recesoCordoba &&
		recesoMendoza &&
		recesoCatamarca &&
		recesoChubut &&
		recesoSantaCruz &&
		recesoEntreRios &&
		recesoCorrientes &&
		mismoRecesoCentro &&
		recesoSanLuis === recesoCordoba &&
		recesoMisiones === recesoCordoba &&
		recesoSalta === recesoCordoba &&
		recesoRioNegro === recesoCordoba &&
		recesoSantaFe === recesoCordoba
	) {
		description = `¿Cuándo son las vacaciones de invierno ${anio}? CABA y Chaco, ${recesoCaba}; San Luis y diez provincias, ${recesoCordoba.replace(' de julio', '')}; Mendoza, ${recesoMendoza.replace(' de julio', '')}. Catorce ya confirmaron.`;
	} else if (
		recesoCaba &&
		recesoCordoba &&
		recesoMendoza &&
		recesoCatamarca &&
		recesoChubut &&
		recesoSantaCruz &&
		recesoEntreRios &&
		recesoCorrientes &&
		mismoRecesoCentro &&
		recesoSanLuis === recesoCordoba &&
		recesoMisiones === recesoCordoba &&
		recesoSalta === recesoCordoba &&
		recesoRioNegro === recesoCordoba &&
		recesoSantaFe === recesoCordoba
	) {
		description = `¿Cuándo son las vacaciones de invierno ${anio}? CABA ${recesoCaba}; San Luis y diez provincias, ${recesoCordoba.replace(' de julio', '')}; Mendoza, ${recesoMendoza.replace(' de julio', '')}. Trece ya confirmaron.`;
	} else if (
		recesoCaba &&
		recesoCordoba &&
		recesoMendoza &&
		recesoCatamarca &&
		recesoChubut &&
		recesoSantaCruz &&
		recesoEntreRios &&
		recesoCorrientes &&
		mismoRecesoCentro &&
		recesoSanLuis === recesoCordoba &&
		recesoMisiones === recesoCordoba &&
		recesoSalta === recesoCordoba &&
		recesoRioNegro === recesoCordoba
	) {
		description = `¿Cuándo son las vacaciones de invierno ${anio}? CABA ${recesoCaba}; San Luis y nueve provincias, ${recesoCordoba.replace(' de julio', '')}; Mendoza, ${recesoMendoza.replace(' de julio', '')}. Doce ya confirmaron.`;
	} else if (recesoCaba && recesoCordoba && recesoMendoza && recesoCatamarca && recesoChubut && recesoSantaCruz && recesoEntreRios && recesoCorrientes && mismoRecesoCentro && recesoSanLuis === recesoCordoba && recesoMisiones === recesoCordoba) {
		description = `¿Cuándo son las vacaciones de invierno ${anio}? CABA ${recesoCaba}; San Luis y siete provincias, ${recesoCordoba.replace(' de julio', '')}; Mendoza, ${recesoMendoza.replace(' de julio', '')}. Diez ya confirmaron.`;
	} else if (recesoCaba && recesoCordoba && recesoMendoza && recesoCatamarca && recesoChubut && recesoSantaCruz && recesoEntreRios && recesoCorrientes && mismoRecesoCentro && recesoSanLuis === recesoCordoba) {
		description = `¿Cuándo son las vacaciones de invierno ${anio}? CABA ${recesoCaba}; San Luis y seis provincias, ${recesoCordoba.replace(' de julio', '')}; Mendoza, ${recesoMendoza.replace(' de julio', '')}. Nueve ya confirmaron.`;
	} else if (recesoCaba && recesoCordoba && recesoMendoza && recesoCatamarca && recesoChubut && recesoSantaCruz && recesoEntreRios && recesoCorrientes && mismoRecesoCentro) {
		description = `¿Cuándo son las vacaciones de invierno ${anio}? CABA ${recesoCaba}; Catamarca, Chubut, Córdoba, Corrientes, Entre Ríos y Santa Cruz ${recesoCordoba.replace(' de julio', '')}; Mendoza ${recesoMendoza.replace(' de julio', '')}.`;
	} else if (recesoCaba && recesoCordoba && recesoMendoza && recesoCatamarca && recesoChubut && recesoSantaCruz && recesoCatamarca === recesoCordoba && recesoChubut === recesoCordoba && recesoSantaCruz === recesoCordoba) {
		const santaFe = calendario?.jurisdicciones['santa-fe'];
		const desdeSantaFe =
			santaFe && santaFe.estado !== 'oficial' && santaFe.invierno.desde?.startsWith(`${anio}-07-`) && !santaFe.invierno.hasta
				? Number(santaFe.invierno.desde.slice(8))
				: null;
		const cordobaCorto = recesoCordoba.replace(' de julio', '');
		const mendozaCorto = recesoMendoza.replace(' de julio', '');
		description = desdeSantaFe
			? `¿Cuándo son las vacaciones de invierno ${anio}? CABA ${recesoCaba}; Catamarca, Chubut, Córdoba y Santa Cruz ${cordobaCorto}; Mendoza ${mendozaCorto}. Santa Fe, desde el ${desdeSantaFe}.`
			: `¿Cuándo son las vacaciones de invierno ${anio}? CABA ${recesoCaba}; Catamarca, Chubut, Córdoba y Santa Cruz ${cordobaCorto}; Mendoza ${mendozaCorto}. El resto, a confirmar.`;
	} else if (recesoCaba && recesoCordoba && recesoMendoza) {
		const santaFe = calendario?.jurisdicciones['santa-fe'];
		const desdeSantaFe =
			santaFe && santaFe.estado !== 'oficial' && santaFe.invierno.desde?.startsWith(`${anio}-07-`) && !santaFe.invierno.hasta
				? Number(santaFe.invierno.desde.slice(8))
				: null;
		const cordobaCorto = recesoCordoba.replace(' de julio', '');
		const mendozaCorto = recesoMendoza.replace(' de julio', '');
		description = desdeSantaFe
			? `¿Cuándo son las vacaciones de invierno ${anio}? CABA del ${recesoCaba}, Córdoba del ${cordobaCorto} y Mendoza del ${mendozaCorto}. Santa Fe, previsto desde el ${desdeSantaFe} de julio.`
			: `¿Cuándo son las vacaciones de invierno ${anio}? CABA del ${recesoCaba}, Córdoba del ${cordobaCorto} y Mendoza del ${mendozaCorto}. El resto, a confirmar.`;
	} else if (recesoCaba && recesoCordoba) {
		const santaFe = calendario?.jurisdicciones['santa-fe'];
		const desdeSantaFe =
			santaFe && santaFe.estado !== 'oficial' && santaFe.invierno.desde?.startsWith(`${anio}-07-`) && !santaFe.invierno.hasta
				? Number(santaFe.invierno.desde.slice(8))
				: null;
		description = desdeSantaFe
			? `¿Cuándo son las vacaciones de invierno ${anio}? CABA del ${recesoCaba} y Córdoba del ${recesoCordoba}. Santa Fe, previsto desde el ${desdeSantaFe} de julio.`
			: `¿Cuándo son las vacaciones de invierno ${anio}? CABA del ${recesoCaba} y Córdoba del ${recesoCordoba}. El resto de las provincias, a confirmar.`;
	} else if (oficiales.length === 1 && oficiales[0]?.slug === 'caba' && recesoCaba) {
		const desde = Number(caba?.invierno.desde?.slice(8));
		const hasta = Number(caba?.invierno.hasta?.slice(8));
		description = `¿Cuándo son las vacaciones de invierno ${anio}? Fechas del receso invernal en las 24 provincias. CABA ya confirmó del ${desde} al ${hasta} de julio. Actualizado.`;
	} else if (oficiales.length > 0) {
		const nombres = oficiales.map((provincia) => (provincia.slug === 'caba' ? 'CABA' : provincia.nombre)).join(', ');
		description = encajarCalendario([
			`¿Cuándo son las vacaciones de invierno ${anio}? Fechas del receso invernal en las 24 provincias. Ya confirmaron: ${nombres}. Actualizado.`,
			`¿Cuándo son las vacaciones de invierno ${anio}? Receso invernal por provincia. Ya confirmaron: ${nombres}. Actualizado.`,
		]);
	}
	return { ruta: `/vacaciones-de-invierno-${anio}/`, title, description, tituloLibre: true };
}

/** Título de cada jurisdicción: siempre arranca con «Calendario Escolar {año} {provincia}» y no usa la pregunta. */
export function tituloCalendarioProvincia(provincia: Provincia, jurisdiccion: Pick<Jurisdiccion, 'inicio'>, anio: number): Pick<MetaPagina, 'title' | 'tituloLibre'> {
	const base = `Calendario Escolar ${anio} ${nombreCalendario(provincia)}`;
	const conInicio = jurisdiccion.inicio ? `${base}: clases desde el ${diaMesCorto(jurisdiccion.inicio)}` : null;
	const pendiente = `${base}: inicio de clases`;
	const vacaciones = `${base}: inicio y vacaciones`;
	const candidatos = conInicio ? [conInicio, vacaciones, pendiente, base] : [pendiente, base];
	const title = conInicio ?? candidatos.find((texto) => texto.length <= MAX_TITULO) ?? candidatos[0]!;
	return title.length > MAX_TITULO ? { title, tituloLibre: true } : { title };
}

export function metaCalendarioProvincia(provincia: Provincia, jurisdiccion: Jurisdiccion, anio: number): MetaPagina {
	const detalle = detalleMetaCalendarioProvincia(provincia, jurisdiccion, anio);
	const encabezado = tituloCalendarioProvincia(provincia, jurisdiccion, anio);
	const { tituloLibre: _anterior, title: _titulo, ...resto } = detalle;
	return encabezado.tituloLibre ? { ...resto, title: encabezado.title, tituloLibre: true } : { ...resto, title: encabezado.title };
}

function detalleMetaCalendarioProvincia(provincia: Provincia, jurisdiccion: Jurisdiccion, anio: number): MetaPagina {
	if (provincia.slug === 'caba' && anio === 2027 && jurisdiccion.estado === 'oficial') {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Agenda Educativa 2027 CABA: clases del 1 de marzo al 17 de diciembre',
			description:
				'Oficial: en CABA las clases 2027 empiezan el lunes 1 de marzo (secundario el 3), el receso de invierno es del 19 al 30 de julio y terminan el 17 de diciembre.',
			tituloLibre: true,
		};
	}
	if (provincia.slug === 'caba' && anio === 2027) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Agenda Educativa 2027 CABA: calendario escolar porteño',
			description:
				'Agenda Educativa 2027 de la Ciudad de Buenos Aires: inicio de clases, vacaciones de invierno, feriados y fin del ciclo lectivo. Calendario para imprimir.',
		};
	}
	if (provincia.slug === 'cordoba' && anio === 2027 && jurisdiccion.estado === 'oficial') {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario escolar 2027 Córdoba: inicio, vacaciones y fin',
			description:
				'Calendario escolar 2027 oficial de Córdoba: inicio el 1 de marzo, vacaciones de invierno del 12 al 23 de julio y fin el 17 de diciembre. Resolución 197/2026.',
		};
	}
	if (provincia.slug === 'mendoza' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Mendoza 2027? 1 de marzo',
			description:
				'Oficial por la Resolución 7715-DGE: en Mendoza las clases 2027 empiezan el 1 de marzo, el receso es del 5 al 16 de julio y terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'mendoza' && anio === 2027 && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Mendoza 2027? 1 de marzo',
			description:
				'La DGE anunció el calendario 2027 de Mendoza: inicio el 1 de marzo, receso del 5 al 16 de julio y fin el 17 de diciembre. La resolución sigue pendiente.',
		};
	}
	if (provincia.slug === 'santa-fe' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 Santa Fe: clases desde el 1/3',
			description:
				'Oficial, ministro José Goity, 11/12/2026: en Santa Fe las clases empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'corrientes' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Corrientes 2027? 1 de marzo',
			description:
				'Oficial por la Res. 4379/26: en Corrientes las clases 2027 empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'corrientes' && anio === 2027 && jurisdiccion.estado !== 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Corrientes 2027? 1 de marzo',
			description:
				'La ministra Ana Miño (prensa del 1/12/2026) anunció que las clases 2027 en Corrientes empiezan el 1 de marzo. Receso y fin sin fecha: falta la resolución.',
		};
	}
	if (provincia.slug === 'entre-rios' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Entre Ríos 2027? 1 de marzo',
			description:
				'Oficial por la Res. CGE 2242: en Entre Ríos las clases empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 22 de diciembre.',
		};
	}
	if (provincia.slug === 'san-luis' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en San Luis 2027? 24 de febrero',
			description:
				'Oficial por el Decreto 16807/2026: en San Luis las clases empiezan el 24 de febrero, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'misiones' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Misiones 2027? 1 de marzo',
			description:
				'Oficial, Res. 821/26 y CGE 8053/26: en Misiones las clases van del 1/3 al 3/12, el invierno del 12 al 23/7 y los docentes vuelven el 23/2. Cierre el 16/12.',
		};
	}
	if (provincia.slug === 'salta' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Salta 2027? 1 de marzo',
			description:
				'Oficial por la Res. 093/26: en Salta las clases empiezan el 1 de marzo, el invierno va del 12 al 23 de julio y terminan el 17 de diciembre. Son 190 días.',
		};
	}
	if (provincia.slug === 'rio-negro' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Río Negro 2027? 1 de marzo',
			description:
				'Oficial, Res. 6550/26: período común en Río Negro del 1 de marzo al 15 de diciembre, invierno del 12 al 23 de julio. El RIE empieza el 16 de febrero.',
		};
	}
	if (provincia.slug === 'chaco' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 Chaco: clases desde el 1/3',
			description:
				'Oficial, Res. 6188-26: en Chaco el Primario empieza el 1 de marzo, el invierno va del 19 al 30 de julio y las clases terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'formosa' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 Formosa: clases desde el 2/3',
			description:
				'Oficial por la Res. 3963/26: en Formosa las clases empiezan el 2 de marzo, el invierno va del 12 al 23 de julio y terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'jujuy' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 Jujuy: clases desde el 1/3',
			description:
				'Oficial, anexo CFE 17/12/2026: en Jujuy las clases empiezan el 1 de marzo, el invierno va del 19 al 30 de julio y terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'jujuy' && anio === 2027 && jurisdiccion.estado !== 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Jujuy 2027? 1 de marzo',
			description:
				'¿Cuándo empiezan las clases 2027 en Jujuy? Anunciado por Teseira el 5/12: inicio el 1 de marzo, receso del 19 al 30 de julio y fin el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'la-pampa' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 La Pampa: clases desde el 1/3',
			description:
				'Oficial, anexo CFE 17/12/2026: en La Pampa las clases empiezan el 1 de marzo, el invierno va del 12 al 23 de julio y terminan el 23 de diciembre.',
		};
	}
	if (provincia.slug === 'la-pampa' && anio === 2027 && jurisdiccion.estado !== 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en La Pampa 2027? 1 de marzo',
			description:
				'¿Cuándo empiezan las clases 2027 en La Pampa? Anunciado por el Ministerio 9/12/2026: clases del 1/3 al 23/12, invierno 12 al 23/7. Falta la resolución.',
		};
	}
	if (provincia.slug === 'san-juan' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 San Juan: clases desde el 1/3',
			description:
				'Oficial, anexo CFE 17/12/2026: San Juan empieza el 1/3 (secundario el 3/3), invierno del 12 al 23 de julio y fin el 17 de diciembre. Ya es oficial.',
		};
	}
	if (provincia.slug === 'san-juan' && anio === 2027 && jurisdiccion.estado !== 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en San Juan 2027? 1 de marzo',
			description:
				'¿Cuándo empiezan las clases 2027 en San Juan? Anunciado, Res. 23745-ME-2026 (prensa 10/12): inicio 1/3 (secundario 3/3), invierno 12 al 23/7 y fin 17/12.',
		};
	}
	if (provincia.slug === 'la-rioja' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 La Rioja: clases desde el 2/3',
			description:
				'Oficial, Res. Ministerial Nº 2942: en La Rioja las clases empiezan el 2 de marzo, el invierno va del 12 al 23 de julio y terminan el 3 de diciembre.',
		};
	}
	if (provincia.slug === 'la-rioja' && anio === 2027 && jurisdiccion.estado !== 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 La Rioja: clases desde el 2/3',
			description:
				'Prensa del 15/12/2026, a confirmar hasta la publicación oficial: en La Rioja, inicio el 2 de marzo, invierno del 12 al 23 de julio y fin el 3 de diciembre.',
		};
	}
	if (provincia.slug === 'tucuman' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 Tucumán: clases desde el 1/3',
			description:
				'Oficial, anexo CFE 17/12/2026: en Tucumán las clases empiezan el 1 de marzo, el invierno va del 12 al 23 de julio y terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'tucuman' && anio === 2027 && jurisdiccion.estado !== 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Inicio de clases 2027 Tucumán: ciclo lectivo',
			description:
				'¿Cuándo empiezan las clases 2027 en Tucumán? Anunciado por Montaldo el 3/11/2026: inicio el 1 de marzo. Receso de invierno y fin del ciclo, a definir.',
		};
	}
	if (provincia.slug === 'catamarca' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Catamarca 2027? 1 de marzo',
			description:
				'Oficial, Portal del Gobierno 2/12/2026: en Catamarca las clases empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'chubut' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Chubut 2027? 22 de febrero',
			description:
				'Oficial por la Res. 755/26: período común en Chubut el 22 de febrero, receso del 12 al 23 de julio y fin el 17 de diciembre. El especial, el 25 de enero.',
		};
	}
	if (provincia.slug === 'santa-cruz' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: '¿Cuándo empiezan las clases en Santa Cruz 2027? 1 de marzo',
			description:
				'Oficial por el Acuerdo CPE 262/26: en Santa Cruz las clases empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
		};
	}
	if (provincia.slug === 'buenos-aires' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 Buenos Aires: clases desde el 1/3',
			description:
				'Oficial, anexo CFE 17/12/2026: en Buenos Aires las clases empiezan el 1 de marzo, el invierno va del 19 al 30 de julio y terminan el 21 de diciembre.',
		};
	}
	if (provincia.slug === 'buenos-aires' && anio === 2027) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Inicio de clases 2027 en Buenos Aires: calendario escolar',
			description:
				'Ciclo lectivo 2027 en la Provincia de Buenos Aires: cuándo empiezan las clases, vacaciones de invierno, feriados y fin de clases. Calendario para imprimir.',
		};
	}
	if (provincia.slug === 'neuquen' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 Neuquén: clases desde el 25/2',
			description:
				'Oficial, anexo CFE 17/12/2026: en Neuquén las clases empiezan el 25 de febrero, el invierno va del 12 al 23 de julio y terminan el 22 de diciembre.',
		};
	}
	if (provincia.slug === 'tierra-del-fuego' && anio === 2027 && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 Tierra del Fuego: clases desde el 24/2',
			description:
				'Oficial, anexo CFE 17/12/2026: Tierra del Fuego empieza el 24 de febrero, invierno del 12 al 30 de julio y fin el 23 de diciembre. Ya es oficial.',
		};
	}
	if (provincia.slug === 'santiago-del-estero' && anio === 2027 && jurisdiccion.inicio && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return {
			ruta: `/calendario-escolar-${anio}/${provincia.slug}/`,
			title: 'Calendario Escolar 2027 Santiago del Estero: clases desde el 1/3',
			description:
				'Anexo CFE 17/12/2026: Santiago del Estero empieza el 1 de marzo, invierno del 19 al 30 de julio. El fin queda a confirmar: el anexo imprime 17/12/2007.',
		};
	}
	const corto = nombreCalendario(provincia);
	const pedido = `Calendario escolar ${anio} ${corto}: inicio de clases`;
	const sinEscolar = `Calendario ${anio} ${corto}: inicio de clases`;
	const title = dentro(pedido, MAX_TITULO) ? pedido : dentro(sinEscolar, MAX_TITULO) ? sinEscolar : `Calendario escolar ${anio} ${corto}`;
	const lugar = lugarCalendario(provincia);
	const organo = provincia.slug === 'mendoza' ? 'la DGE' : 'el Ministerio de Educación';
	const description =
		jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta
			? encajarCalendario([
					`Clases ${anio} en ${lugar}: inicio el ${diaMesCorto(jurisdiccion.inicio)}, vacaciones de invierno del ${diaMesCorto(jurisdiccion.invierno.desde)} al ${diaMesCorto(jurisdiccion.invierno.hasta)} y fin el ${diaMesCorto(jurisdiccion.fin)}. Calendario mes por mes con feriados para imprimir.`,
					`Clases ${anio} en ${lugar}: inicio el ${diaMesCorto(jurisdiccion.inicio)}, vacaciones de invierno del ${diaMesCorto(jurisdiccion.invierno.desde)} al ${diaMesCorto(jurisdiccion.invierno.hasta)} y fin el ${diaMesCorto(jurisdiccion.fin)}.`,
				])
			: encajarCalendario([
					`¿Cuándo empiezan las clases ${anio} en ${lugar}? Ciclo lectivo, vacaciones de invierno, feriados y fin de clases según ${organo}. Calendario para imprimir gratis.`,
					`¿Cuándo empiezan las clases ${anio} en ${lugar}? Ciclo lectivo, vacaciones de invierno, feriados y fin de clases según ${organo}. Calendario para imprimir.`,
					`¿Cuándo empiezan las clases ${anio} en ${lugar}? Inicio, vacaciones de invierno, feriados y fin de clases según ${organo}. Para imprimir gratis.`,
					`¿Cuándo empiezan las clases ${anio} en ${lugar}? Inicio, vacaciones de invierno y fin de clases según ${organo}. Calendario para imprimir.`,
					`Inicio de clases ${anio} en ${lugar}, vacaciones de invierno y fin del ciclo según ${organo}. Calendario para imprimir gratis.`,
				]);
	return { ruta: `/calendario-escolar-${anio}/${provincia.slug}/`, title, description };
}

export function todasLasMetas(desde = new Date()): MetaPagina[] {
	const hoy = fechaArgentina(desde);
	const meses = MESES_SLUG.map((slug) => {
		const mes = mesDeSlug(slug) ?? 1;
		return metaMes(mes, hoy.anio, efemeridesDelMes(efemerides, mes, hoy.anio));
	});
	return [
		...Object.values(metaEstaticas),
		metaCalendario(hoy.anio),
		metaMapasIndice(),
		metaMapasProvincias(),
		metaLaminasIndice(),
		metaTarjetasIndice(),
		...TARJETAS.map((set) => metaTarjeta(set)),
		metaProvinciasIndice(),
		...meses,
		...efemerides.map((fecha) => metaEfemeride(fecha, desde)),
		...mapas.map((mapa) => metaMapa(mapa)),
		...publicadas.map((lamina) => metaLamina(lamina)),
		...provincias.map((provincia) => metaProvincia(provincia, mapas.some((mapa) => mapa.provincia?.replaceAll('_', '-') === provincia.slug))),
		...calendarios.flatMap((calendario) => [
			metaCalendarioEscolar(calendario.anio),
			metaVacacionesInvierno(calendario.anio),
			...provincias.map((provincia) => metaCalendarioProvincia(provincia, calendario.jurisdicciones[provincia.slug]!, calendario.anio)),
		]),
	];
}
