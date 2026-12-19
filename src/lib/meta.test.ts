import { describe, expect, it } from 'vitest';
import { efemerides } from '../data/efemerides';
import { publicadas } from '../data/laminas';
import { TARJETAS } from '../data/tarjetas';
import { mapas } from '../data/mapas';
import { provincias } from '../data/provincias';
import { MESES_SLUG, efemeridesDelMes, fechaArgentina, mesDeSlug, pascua } from './calendario';
import { calendarioDe } from '../data/calendario-escolar';
import { MAX_DESCRIPCION, MAX_TITULO, MIN_DESCRIPCION, contarPalabras, h1CalendarioProvincia, htmlProvincia, introMes, metaCalendarioEscolar, metaCalendarioProvincia, metaEfemeride, metaLamina, metaMapa, metaProvincia, metaVacacionesInvierno, todasLasMetas } from './meta';

describe('títulos y descripciones', () => {
	const metas = todasLasMetas(new Date('2026-10-23T12:00:00-03:00'));

	it('cubre las páginas estáticas, los índices y las plantillas', () => {
		const rutas = new Set(metas.map((meta) => meta.ruta));
		expect(rutas.has('/sopa-de-letras/')).toBe(true);
		expect(rutas.has('/efemerides/')).toBe(true);
		expect(rutas.has('/efemerides/mayo/')).toBe(true);
		expect(rutas.has('/mapas/mapa-politico-de-cordoba-con-departamentos/')).toBe(true);
		expect(rutas.has('/laminas/escarapela/')).toBe(true);
		expect(rutas.has('/provincias/cordoba/')).toBe(true);
		expect(metas.filter((meta) => meta.ruta.startsWith('/efemerides/') && MESES_SLUG.some((mes) => meta.ruta === `/efemerides/${mes}/`))).toHaveLength(12);
		expect(metas.filter((meta) => meta.ruta.startsWith('/mapas/') && meta.ruta !== '/mapas/' && meta.ruta !== '/mapas/provincias/')).toHaveLength(mapas.length);
		expect(metas.filter((meta) => meta.ruta.startsWith('/laminas/') && meta.ruta !== '/laminas/')).toHaveLength(publicadas.length);
		expect(metas.filter((meta) => meta.ruta.startsWith('/provincias/') && meta.ruta !== '/provincias/')).toHaveLength(provincias.length);
		expect(metas.filter((meta) => meta.ruta.startsWith('/efemerides/') && !MESES_SLUG.some((mes) => meta.ruta === `/efemerides/${mes}/`) && meta.ruta !== '/efemerides/')).toHaveLength(efemerides.length);
		expect(metas.filter((meta) => meta.ruta.startsWith('/calendario-escolar-2027/'))).toHaveLength(25);
		expect(rutas.has('/calendario-escolar-2027/cordoba/')).toBe(true);
		expect(rutas.has('/vacaciones-de-invierno-2027/')).toBe(true);
		expect(rutas.has('/como-se-califica-en-primaria/')).toBe(true);
		expect(rutas.has('/como-se-califica-en-primaria/provincia-de-buenos-aires/')).toBe(true);
		expect(rutas.has('/como-se-califica-en-primaria/caba/')).toBe(true);
		expect(rutas.has('/calculadora-promedio-primaria/')).toBe(true);
		expect(rutas.has('/como-se-califica-en-primaria/se-repite-primer-grado/')).toBe(true);
		expect(rutas.has('/como-se-califica-en-primaria/como-leer-el-boletin/')).toBe(true);
		expect(rutas.has('/etiquetas-escolares/')).toBe(true);
		expect(rutas.has('/planificador-docente-2027/')).toBe(true);
		expect(rutas.has('/agenda-docente-2027/')).toBe(true);
		expect(rutas.has('/planificacion-anual/')).toBe(true);
		expect(rutas.has('/registro-de-asistencia/')).toBe(true);
		expect(rutas.has('/etiquetas-escolares/cuadernos/')).toBe(true);
		expect(rutas.has('/etiquetas-escolares/utiles/')).toBe(true);
		expect(rutas.has('/tarjetas-educativas/')).toBe(true);
		expect(rutas.has('/tarjetas-educativas/abecedario/')).toBe(true);
		expect(metas.filter((meta) => meta.ruta.startsWith('/tarjetas-educativas/') && meta.ruta !== '/tarjetas-educativas/')).toHaveLength(TARJETAS.length);
	});

	it('no pasa el largo y no repite title ni description', () => {
		const titulos = new Map<string, string>();
		const descripciones = new Map<string, string>();
		const largos: string[] = [];
		for (const meta of metas) {
			if (!meta.tituloLibre && meta.title.length > MAX_TITULO) largos.push(`título ${meta.title.length}: ${meta.ruta} — ${meta.title}`);
			if (!meta.descripcionLibre && meta.description.length > MAX_DESCRIPCION) largos.push(`description ${meta.description.length}: ${meta.ruta} — ${meta.description}`);
			if (!meta.flexible && meta.description.length < MIN_DESCRIPCION) largos.push(`description corta ${meta.description.length}: ${meta.ruta} — ${meta.description}`);
			const tituloPrevio = titulos.get(meta.title);
			if (tituloPrevio) largos.push(`título repetido «${meta.title}» en ${tituloPrevio} y ${meta.ruta}`);
			titulos.set(meta.title, meta.ruta);
			const descripcionPrevia = descripciones.get(meta.description);
			if (descripcionPrevia) largos.push(`description repetida en ${descripcionPrevia} y ${meta.ruta}`);
			descripciones.set(meta.description, meta.ruta);
		}
		expect(largos).toEqual([]);
	});

	it('arma los ejemplos de efemérides, mapas, láminas y provincias', () => {
		const mayo = metaEfemeride(efemerides.find((fecha) => fecha.slug === '25-de-mayo')!, new Date('2026-10-23T12:00:00-03:00'));
		expect(mayo.title).toBe('Día de la Revolución de Mayo: 25 de mayo | Aulita');
		expect(mayo.description).toContain('feriado nacional');
		expect(mayo.description).not.toMatch(/feriado(?! nacional)/);

		const sida = metaEfemeride(efemerides.find((fecha) => fecha.slug === '1-de-diciembre')!, new Date('2026-10-23T12:00:00-03:00'));
		expect(sida.title).toContain('1 de diciembre');
		expect(sida.description).not.toContain('feriado');

		const carnaval = metaEfemeride(efemerides.find((fecha) => fecha.slug === 'carnaval')!, new Date('2026-10-23T12:00:00-03:00'));
		const pascua2027 = pascua(2027);
		expect(carnaval.title).toBe('Carnaval 2027: lunes 8 y martes 9 de febrero | Aulita');
		expect(pascua2027.mes).toBeGreaterThan(0);

		const cordoba = metaMapa(mapas.find((mapa) => mapa.slug === 'mapa-politico-de-cordoba-con-departamentos')!);
		expect(cordoba.title).toBe('Mapa político de Córdoba con departamentos | Aulita');
		expect(cordoba.description).toContain('PDF A4');
		expect(cordoba.description).toContain('CC BY-SA 4.0');

		const america = metaMapa(mapas.find((mapa) => mapa.slug === 'mapa-politico-de-america')!);
		expect(america.title).toBe('Mapa político de América para imprimir (PDF gratis)');
		expect(america.title.length).toBeLessThanOrEqual(60);
		expect(america.description).toBe(
			'Descargá gratis el mapa político de América con países y capitales, en A4 para imprimir. Versión con nombres de países, ideal para la escuela.',
		);
		expect(america.description.length).toBeGreaterThanOrEqual(140);
		expect(america.description.length).toBeLessThanOrEqual(155);

		const escarapela = metaLamina(publicadas.find((lamina) => lamina.slug === 'escarapela')!);
		expect(escarapela.title).toBe('Escarapela argentina para colorear e imprimir | Aulita');
		expect(escarapela.description).toContain('18 de mayo');

		const ficha = metaProvincia(provincias.find((provincia) => provincia.slug === 'cordoba')!, true);
		expect(ficha.title).toBe('Provincia de Córdoba: ficha para imprimir | Aulita');
		expect(ficha.description).toContain('capital (Córdoba)');
		expect(ficha.description).toContain('Con mapa del IGN');
		expect(ficha.description).not.toContain('región');
	});

	it('deja la intro de cada mes entre 80 y 120 palabras', () => {
		const hoy = fechaArgentina(new Date('2026-10-23T12:00:00-03:00'));
		for (const slug of MESES_SLUG) {
			const mes = mesDeSlug(slug) ?? 1;
			const fechas = efemeridesDelMes(efemerides, mes, hoy.anio);
			const anterior = mes === 1 ? 12 : mes - 1;
			const siguiente = mes === 12 ? 1 : mes + 1;
			const palabras = contarPalabras(introMes(mes, hoy.anio, fechas, anterior, siguiente));
			expect(palabras, slug).toBeGreaterThanOrEqual(80);
			expect(palabras, slug).toBeLessThanOrEqual(120);
		}
	});

	it('arma los títulos del calendario escolar 2027', () => {
		expect(metaCalendarioEscolar(2027).title).toBe('Calendario escolar 2027 Argentina: inicio de clases');
		expect(metaCalendarioEscolar(2027).title.length).toBeLessThanOrEqual(60);
		expect(metaCalendarioEscolar(2027).description).toBe(
			'Calendario escolar 2027: oficial en 22 de 24 jurisdicciones, anexo CFE. Buenos Aires, Neuquén, Tucumán, Jujuy, La Pampa y San Juan ya son oficiales.',
		);
		expect(metaCalendarioEscolar(2027).description.length).toBeGreaterThanOrEqual(140);
		expect(metaCalendarioEscolar(2027).description.length).toBeLessThanOrEqual(155);
		expect(metaVacacionesInvierno(2027).title).toBe('Vacaciones de invierno 2027: fechas por provincia en Argentina');
		expect(metaVacacionesInvierno(2027).description).toBe(
			'Vacaciones de invierno 2027: CABA, Buenos Aires, Chaco y Jujuy, 19 al 30 de julio; Tierra del Fuego, 12 al 30; Mendoza, 5 al 16. Veintidós ya confirmaron.',
		);
		expect(metaVacacionesInvierno(2027).description.length).toBeGreaterThanOrEqual(140);
		expect(metaVacacionesInvierno(2027).description.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
		const calendario = calendarioDe(2027);
		const esperado = new Map<string, string>([
			['buenos-aires', 'Calendario Escolar 2027 Buenos Aires: clases desde el 1/3'],
			['caba', 'Calendario Escolar 2027 CABA: clases desde el 1/3'],
			['catamarca', 'Calendario Escolar 2027 Catamarca: clases desde el 1/3'],
			['chaco', 'Calendario Escolar 2027 Chaco: clases desde el 1/3'],
			['chubut', 'Calendario Escolar 2027 Chubut: clases desde el 22/2'],
			['cordoba', 'Calendario Escolar 2027 Córdoba: clases desde el 1/3'],
			['corrientes', 'Calendario Escolar 2027 Corrientes: clases desde el 1/3'],
			['entre-rios', 'Calendario Escolar 2027 Entre Ríos: clases desde el 1/3'],
			['formosa', 'Calendario Escolar 2027 Formosa: clases desde el 2/3'],
			['jujuy', 'Calendario Escolar 2027 Jujuy: clases desde el 1/3'],
			['la-pampa', 'Calendario Escolar 2027 La Pampa: clases desde el 1/3'],
			['la-rioja', 'Calendario Escolar 2027 La Rioja: clases desde el 2/3'],
			['mendoza', 'Calendario Escolar 2027 Mendoza: clases desde el 1/3'],
			['misiones', 'Calendario Escolar 2027 Misiones: clases desde el 1/3'],
			['neuquen', 'Calendario Escolar 2027 Neuquén: clases desde el 25/2'],
			['rio-negro', 'Calendario Escolar 2027 Río Negro: clases desde el 1/3'],
			['salta', 'Calendario Escolar 2027 Salta: clases desde el 1/3'],
			['san-juan', 'Calendario Escolar 2027 San Juan: clases desde el 1/3'],
			['san-luis', 'Calendario Escolar 2027 San Luis: clases desde el 24/2'],
			['santa-cruz', 'Calendario Escolar 2027 Santa Cruz: clases desde el 1/3'],
			['santa-fe', 'Calendario Escolar 2027 Santa Fe: clases desde el 1/3'],
			['santiago-del-estero', 'Calendario Escolar 2027 Santiago del Estero: clases desde el 1/3'],
			['tierra-del-fuego', 'Calendario Escolar 2027 Tierra del Fuego: clases desde el 24/2'],
			['tucuman', 'Calendario Escolar 2027 Tucumán: clases desde el 1/3'],
		]);
		for (const provincia of provincias) {
			const meta = metaCalendarioProvincia(provincia, calendario.jurisdicciones[provincia.slug]!, 2027);
			expect(meta.title.startsWith('Calendario Escolar 2027 '), meta.title).toBe(true);
			expect(meta.title, meta.title).not.toContain('¿Cuándo empiezan');
			if (!meta.tituloLibre) expect(meta.title.length, meta.title).toBeLessThanOrEqual(60);
			if (provincia.slug === 'buenos-aires') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario Escolar 2027 Buenos Aires: clases desde el 1/3');
				expect(meta.description).toBe(
					'Oficial, anexo CFE 17/12/2026: en Buenos Aires las clases empiezan el 1 de marzo, el invierno va del 19 al 30 de julio y terminan el 21 de diciembre.',
				);
				expect(meta.description).not.toMatch(/a definir|\?/i);
			} else if (provincia.slug === 'caba') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Agenda Educativa 2027 de CABA: inicio de clases el 1 de marzo');
				expect(meta.description).toBe(
					'Oficial: en CABA las clases 2027 empiezan el lunes 1 de marzo (secundario el 3), el receso de invierno es del 19 al 30 de julio y terminan el 17 de diciembre.',
				);
				expect(meta.tituloLibre).toBeUndefined();
			} else if (provincia.slug === 'cordoba') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario escolar 2027 en Córdoba (oficial)');
				expect(meta.description).toBe(
					'Calendario escolar 2027 oficial de Córdoba: inicio el 1 de marzo, vacaciones de invierno del 12 al 23 de julio y fin el 17 de diciembre. Resolución 197/2026.',
				);
			} else if (provincia.slug === 'santa-fe') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Santa Fe 2027? El 1 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial, ministro José Goity, 11/12/2026: en Santa Fe las clases empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
				);
				expect(meta.description).toContain('José Goity');
				expect(meta.description).toContain('11/12/2026');
				expect(meta.description).toContain('17 de diciembre');
				expect(meta.description).not.toMatch(/a definir|anunciado/i);
			} else if (provincia.slug === 'corrientes') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Corrientes 2027? El 1 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial por la Res. 4379/26: en Corrientes las clases 2027 empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
				);
				expect(meta.description).toContain('4379/26');
				expect(meta.description).toContain('17 de diciembre');
			} else if (provincia.slug === 'entre-rios') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Entre Ríos 2027? El 1 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial por la Res. CGE 2242: en Entre Ríos las clases empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 22 de diciembre.',
				);
				expect(meta.description).toContain('2242');
				expect(meta.description).toContain('22 de diciembre');
			} else if (provincia.slug === 'san-luis') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en San Luis 2027? El 24 de febrero');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial por el Decreto 16807/2026: en San Luis las clases empiezan el 24 de febrero, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
				);
				expect(meta.description).toContain('16807/2026');
				expect(meta.description).toContain('Oficial');
				expect(meta.description).toContain('17 de diciembre');
			} else if (provincia.slug === 'misiones') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Misiones 2027? El 1 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial, Res. 821/26 y CGE 8053/26: en Misiones las clases van del 1/3 al 3/12, el invierno del 12 al 23/7 y los docentes vuelven el 23/2. Cierre el 16/12.',
				);
				expect(meta.description).toContain('821/26');
				expect(meta.description).toContain('8053/26');
				expect(meta.description).toContain('1/3');
				expect(meta.description).toContain('3/12');
				expect(meta.description).toContain('23/2');
			} else if (provincia.slug === 'salta') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Salta 2027? El 1 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial por la Res. 093/26: en Salta las clases empiezan el 1 de marzo, el invierno va del 12 al 23 de julio y terminan el 17 de diciembre. Son 190 días.',
				);
				expect(meta.description).toContain('093/26');
				expect(meta.description).toContain('1 de marzo');
				expect(meta.description).toContain('12 al 23 de julio');
				expect(meta.description).toContain('17 de diciembre');
				expect(meta.description).toContain('190');
			} else if (provincia.slug === 'rio-negro') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Río Negro 2027? El 1 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial, Res. 6550/26: período común en Río Negro del 1 de marzo al 15 de diciembre, invierno del 12 al 23 de julio. El RIE empieza el 16 de febrero.',
				);
				expect(meta.description).toContain('6550/26');
				expect(meta.description).toContain('1 de marzo');
				expect(meta.description).toContain('15 de diciembre');
				expect(meta.description).toContain('16 de febrero');
			} else if (provincia.slug === 'jujuy') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario Escolar 2027 Jujuy: clases desde el 1/3');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial, anexo CFE 17/12/2026: en Jujuy las clases empiezan el 1 de marzo, el invierno va del 19 al 30 de julio y terminan el 17 de diciembre.',
				);
				expect(meta.description).toContain('Oficial');
				expect(meta.description).toContain('17 de diciembre');
				expect(meta.description).not.toMatch(/a definir|\?/i);
			} else if (provincia.slug === 'la-pampa') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario Escolar 2027 La Pampa: clases desde el 1/3');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial, anexo CFE 17/12/2026: en La Pampa las clases empiezan el 1 de marzo, el invierno va del 12 al 23 de julio y terminan el 23 de diciembre.',
				);
				expect(meta.description).toContain('Oficial');
				expect(meta.description).toContain('23 de diciembre');
				expect(meta.description).not.toMatch(/a definir|\?/i);
			} else if (provincia.slug === 'la-rioja') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario escolar 2027 de La Rioja: inicio anunciado el 2 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.title.startsWith('Calendario Escolar 2027 La Rioja')).toBe(true);
				expect(meta.title).not.toContain('¿');
				expect(meta.description).toBe(
					'Prensa del 15/12/2026, a confirmar hasta la publicación oficial: en La Rioja, inicio el 2 de marzo, invierno del 12 al 23 de julio y fin el 3 de diciembre.',
				);
				expect(meta.description).toContain('15/12/2026');
				expect(meta.description).toContain('a confirmar');
				expect(meta.description).toContain('2 de marzo');
				expect(meta.description).toContain('12 al 23 de julio');
				expect(meta.description).toContain('3 de diciembre');
				expect(meta.description).toContain('publicación oficial');
				expect(meta.description).not.toMatch(/no hay fecha/i);
			} else if (provincia.slug === 'san-juan') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario Escolar 2027 San Juan: clases desde el 1/3');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial, anexo CFE 17/12/2026: San Juan empieza el 1/3 (secundario el 3/3), invierno del 12 al 23 de julio y fin el 17 de diciembre. Ya es oficial.',
				);
				expect(meta.description).toContain('Oficial');
				expect(meta.description).toContain('secundario el 3/3');
				expect(meta.description).not.toMatch(/a definir|\?/i);
			} else if (provincia.slug === 'tucuman') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario Escolar 2027 Tucumán: clases desde el 1/3');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial, anexo CFE 17/12/2026: en Tucumán las clases empiezan el 1 de marzo, el invierno va del 12 al 23 de julio y terminan el 17 de diciembre.',
				);
				expect(meta.description).toContain('Oficial');
				expect(meta.description).toContain('17 de diciembre');
				expect(meta.description).not.toMatch(/a definir|\?/i);
			} else if (provincia.slug === 'neuquen') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario Escolar 2027 Neuquén: clases desde el 25/2');
				expect(meta.description).toBe(
					'Oficial, anexo CFE 17/12/2026: en Neuquén las clases empiezan el 25 de febrero, el invierno va del 12 al 23 de julio y terminan el 22 de diciembre.',
				);
				expect(meta.description).not.toMatch(/a definir|\?/i);
			} else if (provincia.slug === 'tierra-del-fuego') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario Escolar 2027 Tierra del Fuego: clases desde el 24/2');
				expect(meta.tituloLibre).toBe(true);
				expect(meta.description).toBe(
					'Oficial, anexo CFE 17/12/2026: Tierra del Fuego empieza el 24 de febrero, invierno del 12 al 30 de julio y fin el 23 de diciembre. Ya es oficial.',
				);
				expect(meta.description).toContain('12 al 30 de julio');
				expect(meta.description).not.toMatch(/a definir|\?/i);
			} else if (provincia.slug === 'santiago-del-estero') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('Calendario Escolar 2027 Santiago del Estero: clases desde el 1/3');
				expect(meta.tituloLibre).toBe(true);
				expect(meta.description).toBe(
					'Anexo CFE 17/12/2026: Santiago del Estero empieza el 1 de marzo, invierno del 19 al 30 de julio. El fin queda a confirmar: el anexo imprime 17/12/2007.',
				);
				expect(meta.description).toContain('17/12/2007');
				expect(meta.description).toContain('a confirmar');
				expect(meta.description).not.toMatch(/\?/i);
			} else if (provincia.slug === 'mendoza') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Mendoza 2027? El 1 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial por la Resolución 7715-DGE: en Mendoza las clases 2027 empiezan el 1 de marzo, el receso es del 5 al 16 de julio y terminan el 17 de diciembre.',
				);
			} else if (provincia.slug === 'catamarca') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Catamarca 2027? El 1 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial, Portal del Gobierno 2/12/2026: en Catamarca las clases empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
				);
				expect(meta.description).toContain('Portal del Gobierno');
				expect(meta.description).toContain('2/12/2026');
				expect(meta.description).not.toMatch(/Prensa del 3\/12\/2026/);
			} else if (provincia.slug === 'chubut') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Chubut 2027? El 22 de febrero');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial por la Res. 755/26: período común en Chubut el 22 de febrero, receso del 12 al 23 de julio y fin el 17 de diciembre. El especial, el 25 de enero.',
				);
				expect(meta.description).toContain('755/26');
				expect(meta.description).toContain('25 de enero');
			} else if (provincia.slug === 'formosa') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Formosa 2027? El 2 de marzo');
				expect(meta.title).toBe('Calendario Escolar 2027 Formosa: clases desde el 2/3');
				expect(meta.title.startsWith('Calendario Escolar 2027 Formosa')).toBe(true);
				expect(meta.title).not.toContain('¿');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial por la Res. 3963/26: en Formosa las clases empiezan el 2 de marzo, el invierno va del 12 al 23 de julio y terminan el 17 de diciembre.',
				);
				expect(meta.description).toContain('3963/26');
				expect(meta.description).toContain('2 de marzo');
				expect(meta.description).toContain('12 al 23 de julio');
				expect(meta.description).toContain('17 de diciembre');
				expect(meta.description).not.toMatch(/a confirmar|anunciado/i);
			} else if (provincia.slug === 'chaco') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Chaco 2027? El 1 de marzo');
				expect(meta.title).toBe('Calendario Escolar 2027 Chaco: clases desde el 1/3');
				expect(meta.title.startsWith('Calendario Escolar 2027 Chaco')).toBe(true);
				expect(meta.title).not.toContain('¿');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial, Res. 6188-26: en Chaco el Primario empieza el 1 de marzo, el invierno va del 19 al 30 de julio y las clases terminan el 17 de diciembre.',
				);
				expect(meta.description).toContain('6188-26');
				expect(meta.description).toContain('1 de marzo');
				expect(meta.description).toContain('19 al 30 de julio');
				expect(meta.description).toContain('17 de diciembre');
			} else if (provincia.slug === 'santa-cruz') {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe('¿Cuándo empiezan las clases en Santa Cruz 2027? El 1 de marzo');
				expect(meta.title.length).toBeLessThanOrEqual(60);
				expect(meta.description).toBe(
					'Oficial por el Acuerdo CPE 262/26: en Santa Cruz las clases empiezan el 1 de marzo, el receso es del 12 al 23 de julio y terminan el 17 de diciembre.',
				);
				expect(meta.description).toContain('262/26');
				expect(meta.description).toContain('17 de diciembre');
			} else {
				expect(h1CalendarioProvincia(provincia, 2027)).toBe(`Calendario escolar 2027 de ${provincia.slug === 'tierra-del-fuego' ? 'Tierra del Fuego' : provincia.nombre}: cuándo empiezan las clases`);
				expect(meta.description).toContain('según el Ministerio de Educación');
			}
			const titulo = esperado.get(provincia.slug);
			if (titulo) expect(meta.title).toBe(titulo);
			expect(meta.description.length, `${meta.ruta} ${meta.description}`).toBeGreaterThanOrEqual(140);
			expect(meta.description.length, `${meta.ruta} ${meta.description}`).toBeLessThanOrEqual(provincia.slug === 'caba' || provincia.slug === 'cordoba' ? MAX_DESCRIPCION : 155);
		}
		expect(metaCalendarioProvincia(provincias.find((provincia) => provincia.slug === 'caba')!, calendario.jurisdicciones.caba!, 2027).title).toBe(
			'Calendario Escolar 2027 CABA: clases desde el 1/3',
		);
		expect(metaCalendarioProvincia(provincias.find((provincia) => provincia.slug === 'santiago-del-estero')!, calendario.jurisdicciones['santiago-del-estero']!, 2027).tituloLibre).toBe(true);
		expect(metaCalendarioProvincia(provincias.find((provincia) => provincia.slug === 'buenos-aires')!, calendario.jurisdicciones['buenos-aires']!, 2027).title.length).toBeLessThanOrEqual(60);
	});

	it('deja el párrafo de cada provincia entre 80 y 100 palabras', () => {
		for (const provincia of provincias) {
			const tieneMapa = mapas.some((mapa) => mapa.provincia?.replaceAll('_', '-') === provincia.slug);
			const palabras = contarPalabras(htmlProvincia(provincia, tieneMapa));
			expect(palabras, provincia.slug).toBeGreaterThanOrEqual(80);
			expect(palabras, provincia.slug).toBeLessThanOrEqual(100);
		}
	});
});
