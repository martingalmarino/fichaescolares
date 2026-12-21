import { actualizadoDe, recesosDe, vecinasDe, type CalendarioEscolar, type Jurisdiccion } from '../data/calendario-escolar';
import { efemerides } from '../data/efemerides';
import { provincias, type Provincia } from '../data/provincias';
import { LEY_FERIADOS, fechaCompleta, fechaDiaMes, feriadosDelAnio, partesIso, puentesDelAnio, type FeriadoCalculado } from './calendario';
import { contarPalabras, h1CalendarioProvincia, lugarCalendario, nombreCalendario } from './meta';

export { LEY_FERIADOS };

export function ministerioDe(provincia: Provincia): string {
	if (provincia.slug === 'caba') return 'Ministerio de Educación de la Ciudad de Buenos Aires';
	if (provincia.slug === 'buenos-aires') return 'Ministerio de Educación de la provincia de Buenos Aires';
	if (provincia.slug === 'mendoza') return 'Dirección General de Escuelas (DGE)';
	if (provincia.slug === 'santa-cruz') return 'Consejo Provincial de Educación de Santa Cruz';
	if (provincia.slug === 'entre-rios') return 'Consejo General de Educación (CGE)';
	if (provincia.slug === 'misiones') return 'Consejo General de Educación (CGE)';
	if (provincia.slug === 'salta') return 'Ministerio de Educación y Cultura de Salta';
	if (provincia.slug === 'chaco') return 'Ministerio de Educación, Cultura, Ciencia y Tecnología del Chaco';
	if (provincia.slug === 'formosa') return 'Ministerio de Cultura y Educación de Formosa';
	return `Ministerio de Educación de ${nombreCalendario(provincia)}`;
}

/** Sujeto de la oración, con artículo. Mendoza publica por la DGE; el resto, por su ministerio. */
export function sujetoOrganismo(provincia: Provincia): string {
	if (provincia.slug === 'mendoza') return 'La Dirección General de Escuelas (DGE)';
	if (provincia.slug === 'santa-cruz') return 'El Consejo Provincial de Educación de Santa Cruz';
	if (provincia.slug === 'entre-rios') return 'El Consejo General de Educación (CGE)';
	if (provincia.slug === 'misiones') return 'El Consejo General de Educación (CGE)';
	if (provincia.slug === 'salta') return 'El Ministerio de Educación y Cultura de Salta';
	if (provincia.slug === 'chaco') return 'El Ministerio de Educación, Cultura, Ciencia y Tecnología del Chaco';
	if (provincia.slug === 'formosa') return 'El Ministerio de Cultura y Educación de Formosa';
	if (provincia.slug === 'caba') return 'El Ministerio de Educación porteño';
	if (provincia.slug === 'buenos-aires') return 'La Dirección General de Cultura y Educación (DGCyE)';
	return `El Ministerio de Educación de ${nombreCalendario(provincia)}`;
}

export function organismoCorto(provincia: Provincia): string {
	if (provincia.slug === 'mendoza') return 'la DGE';
	if (provincia.slug === 'santa-cruz') return 'el Consejo Provincial de Educación';
	if (provincia.slug === 'entre-rios') return 'el Consejo General de Educación';
	if (provincia.slug === 'misiones') return 'el Consejo General de Educación';
	if (provincia.slug === 'salta') return 'el Ministerio de Educación y Cultura';
	if (provincia.slug === 'formosa') return 'el Ministerio de Cultura y Educación';
	if (provincia.slug === 'caba') return 'el Ministerio de Educación porteño';
	if (provincia.slug === 'buenos-aires') return 'la DGCyE';
	return 'el Ministerio de Educación';
}

export function keywordsProvincia(provincia: Provincia, anio: number): string[] {
	const clave = nombreCalendario(provincia)
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase();
	return [
		`calendario escolar ${anio} ${clave}`,
		`inicio de clases ${anio} ${clave}`,
		`ciclo lectivo ${anio} ${clave}`,
		`vacaciones de invierno ${anio} ${clave}`,
	];
}

/** La resolución 197/2026 fija la vuelta a clases el lunes posterior al receso. */
const VUELTA_CORDOBA_2027 = '2027-07-26';

export function keywordsCordoba(anio: number): string[] {
	return [
		`calendario escolar ${anio} córdoba`,
		`inicio de clases ${anio} córdoba`,
		`vacaciones de invierno ${anio} córdoba`,
		`fin de clases ${anio} córdoba`,
		'resolución 197/2026',
	];
}

export function fechaActualizado(iso: string): string {
	const { anio, mes, dia } = partesIso(iso);
	return fechaDiaMes(dia, mes) + ` de ${anio}`;
}

/** «lunes 1 de marzo», sin el año. */
function fechaSinAnio(iso: string): string {
	const { anio, mes, dia } = partesIso(iso);
	return fechaCompleta(anio, mes, dia).replace(` de ${anio}`, '');
}

function fechaBarra(iso: string): string {
	const [anio, mes, dia] = iso.split('-');
	return `${dia}/${mes}/${anio}`;
}

export function fechaTarjeta(iso: string | null): string {
	if (!iso) return 'A confirmar';
	const { anio, mes, dia } = partesIso(iso);
	return fechaCompleta(anio, mes, dia);
}

export function rangoTarjeta(desde: string | null, hasta: string | null): string {
	if (!desde || !hasta) return 'A confirmar';
	const inicio = partesIso(desde);
	const fin = partesIso(hasta);
	if (inicio.mes === fin.mes) return `${inicio.dia} al ${fin.dia} de ${fechaDiaMes(fin.dia, fin.mes).split(' de ')[1]}`;
	return `${fechaDiaMes(inicio.dia, inicio.mes)} al ${fechaDiaMes(fin.dia, fin.mes)}`;
}

/** Fechas que el ministerio anunció y que todavía no son el calendario oficial. */
export function fechasAnunciadas(jurisdiccion: Jurisdiccion | undefined): boolean {
	if (!jurisdiccion || jurisdiccion.estado === 'oficial') return false;
	return Boolean(jurisdiccion.inicio || jurisdiccion.fin || jurisdiccion.invierno.desde || jurisdiccion.invierno.hasta);
}

/** «12 al 23 de julio», o «desde el 12 de julio» si no se anunció el fin. */
export function textoReceso(desde: string | null, hasta: string | null): string {
	if (desde && hasta) return rangoTarjeta(desde, hasta);
	if (desde) {
		const inicio = partesIso(desde);
		return `desde el ${fechaDiaMes(inicio.dia, inicio.mes)}`;
	}
	return 'A confirmar';
}

export function tarjetasFechas(provincia: Provincia, jurisdiccion: Jurisdiccion): { etiqueta: string; valor: string; detalle: string | null }[] {
	const anunciado = fechasAnunciadas(jurisdiccion);
	const visible = anunciado || jurisdiccion.estado === 'oficial';
	const invierno = jurisdiccion.invierno;
	let valorInvierno = 'A confirmar';
	let detalleInvierno: string | null = null;
	if (invierno.desde && invierno.hasta) {
		valorInvierno = rangoTarjeta(invierno.desde, invierno.hasta);
		if (anunciado) detalleInvierno = 'Previsto';
	} else if (invierno.desde) {
		valorInvierno = `Previsto desde el ${fechaTarjeta(invierno.desde)}`;
		detalleInvierno = 'La fecha de fin no se anunció';
	}
	return [
		{
			etiqueta: 'Inicio de clases',
			valor: fechaTarjeta(visible ? jurisdiccion.inicio : null),
			detalle:
				anunciado && jurisdiccion.inicio
					? provincia.slug === 'mendoza'
						? 'Anunciado por la DGE'
						: provincia.slug === 'corrientes'
							? 'Anunciado por la ministra Ana Miño'
							: provincia.slug === 'san-luis'
								? 'La prensa lo atribuye a un decreto'
								: provincia.slug === 'tucuman'
									? 'Anunciado por la ministra Susana Montaldo'
									: provincia.slug === 'jujuy'
										? 'Anunciado por la ministra Daniela Teseira'
										: provincia.slug === 'la-pampa'
											? 'Anunciado por el Ministerio el 9/12/2026'
											: provincia.slug === 'san-juan'
												? 'Secundario el 3/3. Anunciado, prensa 10/12/2026'
												: provincia.slug === 'la-rioja'
													? 'Anunciado por la prensa el 15/12/2026'
													: provincia.slug === 'santiago-del-estero'
														? 'Anexo CFE 17/12/2026'
														: `Anunciado por el ${ministerioDe(provincia)}`
					: provincia.slug === 'chaco' && jurisdiccion.estado === 'oficial'
						? 'Primario. Inicial el 2/3, Secundario el 9/3 y Superior el 5/4'
						: provincia.slug === 'formosa' && jurisdiccion.estado === 'oficial'
							? 'Inicial, Primario y Secundario. Superior el 15/3'
							: provincia.slug === 'la-rioja' && jurisdiccion.estado === 'oficial'
								? 'Inicial, Primario, Secundario y modalidades. Superior el 15/3'
								: null,
		},
		{
			etiqueta: 'Vacaciones de invierno',
			valor: visible ? valorInvierno : 'A confirmar',
			detalle: detalleInvierno,
		},
		{
			etiqueta: 'Fin del ciclo lectivo',
			valor: jurisdiccion.fin ? fechaTarjeta(jurisdiccion.fin) : anunciado ? 'A definir' : 'A confirmar',
			detalle:
				provincia.slug === 'misiones' && jurisdiccion.estado === 'oficial'
					? 'Cierre administrativo'
					: 				provincia.slug === 'chaco' && jurisdiccion.estado === 'oficial'
						? 'Período escolar hasta el 22/12'
						: provincia.slug === 'formosa' && jurisdiccion.estado === 'oficial'
							? 'Superior el 4/12'
							: null,
		},
	];
}

/** Aviso de un anuncio que todavía no es resolución. */
export function avisoAnuncio(provincia: Provincia, jurisdiccion: Jurisdiccion): string {
	if (provincia.slug === 'jujuy' && jurisdiccion.inicio && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta && jurisdiccion.fin) {
		return `La ministra de Educación de Jujuy, Daniela Teseira, anunció el 5 de diciembre de 2026, en una entrevista con Canal 7, las fechas del período común: los docentes vuelven el 15 de febrero, las clases empiezan el ${fechaTarjeta(jurisdiccion.inicio)}, el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el ciclo termina el ${fechaTarjeta(jurisdiccion.fin)}. El período especial que mencionó (inicio el 24 de agosto, receso del 27 de diciembre al 7 de enero y fin el 16 de junio) no entra en esas fechas. Todavía no hay resolución. Estas fechas no son el calendario oficial.`;
	}
	if (provincia.slug === 'tucuman' && jurisdiccion.inicio && !jurisdiccion.invierno.desde && !jurisdiccion.fin) {
		return `La ministra de Educación de Tucumán, Susana Montaldo, anunció el 3 de noviembre de 2026 el inicio de clases para el ${fechaTarjeta(jurisdiccion.inicio)}. No se anunciaron el receso de invierno ni el fin del ciclo 2027. El 18 de diciembre es el cierre del ciclo lectivo 2026, no el fin de 2027. Todavía no hay resolución. Estas fechas no son el calendario oficial.`;
	}
	if (provincia.slug === 'la-pampa' && jurisdiccion.inicio && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta && jurisdiccion.fin) {
		return `El Ministerio de Educación de La Pampa anunció el 9 de diciembre de 2026 que las clases empiezan el ${fechaTarjeta(jurisdiccion.inicio)} en todos los niveles, el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el ciclo termina el ${fechaTarjeta(jurisdiccion.fin)}. El documento completo se publicará en educacion.lapampa.edu.ar y todavía no hay resolución. Estas fechas no son el calendario oficial.`;
	}
	if (provincia.slug === 'san-juan' && jurisdiccion.inicio && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta && jurisdiccion.fin) {
		const secundario = jurisdiccion.inicioSecundario ? fechaTarjeta(jurisdiccion.inicioSecundario) : 'el miércoles 3 de marzo de 2027';
		return `Código Docente difundió el 10 de diciembre de 2026 las fechas de la Resolución N.º 23745-ME-2026 del Ministerio de Educación de San Juan, fechada el 30 de noviembre de 2026. El inicio es el ${fechaTarjeta(jurisdiccion.inicio)} en Inicial, Primaria y Especial, y el ${secundario} en Secundaria. El receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el ciclo termina el ${fechaTarjeta(jurisdiccion.fin)} en Primaria, Secundaria y modalidades. Todavía no está en educacion.sanjuan.gob.ar ni en el Boletín Oficial, así que figura como anunciada. Estas fechas no son el calendario oficial.`;
	}
	if (provincia.slug === 'la-rioja' && jurisdiccion.inicio && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta && jurisdiccion.fin) {
		return `La prensa difundió el 15 de diciembre de 2026 que en La Rioja las clases empiezan el ${fechaTarjeta(jurisdiccion.inicio)}, el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y terminan el ${fechaTarjeta(jurisdiccion.fin)}. El segundo cuatrimestre arranca el 26 de julio. No hay resolución del Ministerio de Educación de La Rioja. Estas fechas no son el calendario oficial.`;
	}
	if (provincia.slug === 'santiago-del-estero' && jurisdiccion.inicio && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta && !jurisdiccion.fin) {
		return `El anexo del CFE del 17 de diciembre de 2026 publica el inicio de clases de Santiago del Estero el ${fechaTarjeta(jurisdiccion.inicio)} y el receso de invierno del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}. En el anexo la finalización está impresa como «17/12/2007», igual que Santa Fe, cuyo fin oficial es 17/12/2027. El fin queda a confirmar hasta que haya una fuente que lo diga con el año 2027.`;
	}
	if (provincia.slug === 'corrientes' && jurisdiccion.inicio && !jurisdiccion.invierno.desde && !jurisdiccion.fin) {
		return `La ministra de Educación de Corrientes, CPN Ana Miño, confirmó el inicio de clases para el ${fechaTarjeta(jurisdiccion.inicio)}, en toda la provincia. No se anunciaron el receso de invierno ni el fin del ciclo, y todavía no hay resolución ni calendario oficial.`;
	}
	const partes: string[] = [];
	if (jurisdiccion.inicio) partes.push(`${sujetoOrganismo(provincia)} anunció el inicio de clases para el ${fechaTarjeta(jurisdiccion.inicio)}.`);
	partes.push('Todavía no hay resolución.');
	if (jurisdiccion.invierno.desde && !jurisdiccion.invierno.hasta) {
		partes.push(`El receso de invierno está previsto desde el ${fechaTarjeta(jurisdiccion.invierno.desde)} y no se anunció la fecha de fin.`);
	} else if (jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		partes.push(`El receso de invierno previsto es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}.`);
	} else if (jurisdiccion.inicio || jurisdiccion.fin) {
		partes.push('No se anunció el receso de invierno.');
	}
	if (jurisdiccion.fin) partes.push(`El fin formal anunciado es el ${fechaTarjeta(jurisdiccion.fin)}.`);
	else partes.push('El fin del ciclo está a definir.');
	partes.push('Estas fechas no son el calendario oficial.');
	return partes.join(' ');
}

const MESES_GRILLA = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] as const;

/** «1 mar», «11 dic». Para las tarjetas de la grilla nacional. */
export function fechaCorta(iso: string): string {
	const { mes, dia } = partesIso(iso);
	return `${dia} ${MESES_GRILLA[mes - 1] ?? ''}`;
}

/** Regiones de la grilla. El campo `region` de cada provincia no coincide con este corte. */
export const regionesEscolares = [
	{ id: 'centro', nombre: 'Centro', slugs: ['buenos-aires', 'caba', 'cordoba', 'entre-rios', 'la-pampa', 'santa-fe'] },
	{ id: 'noa', nombre: 'NOA', slugs: ['catamarca', 'jujuy', 'la-rioja', 'salta', 'santiago-del-estero', 'tucuman'] },
	{ id: 'nea', nombre: 'NEA', slugs: ['chaco', 'corrientes', 'formosa', 'misiones'] },
	{ id: 'cuyo', nombre: 'Cuyo', slugs: ['mendoza', 'san-juan', 'san-luis'] },
	{ id: 'patagonia', nombre: 'Patagonia', slugs: ['chubut', 'neuquen', 'rio-negro', 'santa-cruz', 'tierra-del-fuego'] },
] as const;

export function fraseProvincia(provincia: Provincia, jurisdiccion: Jurisdiccion, anio: number): string {
	const lugar = lugarCalendario(provincia);
	if (provincia.slug === 'la-rioja' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const inicio = partesIso(jurisdiccion.inicio);
		const fin = partesIso(jurisdiccion.fin);
		const desde = partesIso(jurisdiccion.invierno.desde);
		const hasta = partesIso(jurisdiccion.invierno.hasta);
		return `En La Rioja las clases ${anio} empiezan el <time datetime="${jurisdiccion.inicio}">${fechaCompleta(inicio.anio, inicio.mes, inicio.dia)}</time> y terminan el <time datetime="${jurisdiccion.fin}">${fechaCompleta(fin.anio, fin.mes, fin.dia)}</time>. Las vacaciones de invierno son del <time datetime="${jurisdiccion.invierno.desde}">${fechaCompleta(desde.anio, desde.mes, desde.dia)}</time> al <time datetime="${jurisdiccion.invierno.hasta}">${fechaCompleta(hasta.anio, hasta.mes, hasta.dia)}</time>, según la Resolución Ministerial Nº 2942.`;
	}
	if (provincia.slug === 'la-rioja' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const inicio = partesIso(jurisdiccion.inicio);
		const fin = partesIso(jurisdiccion.fin);
		const desde = partesIso(jurisdiccion.invierno.desde);
		const hasta = partesIso(jurisdiccion.invierno.hasta);
		return `En La Rioja el inicio anunciado de las clases ${anio} es el <time datetime="${jurisdiccion.inicio}">${fechaCompleta(inicio.anio, inicio.mes, inicio.dia)}</time>. El invierno va del <time datetime="${jurisdiccion.invierno.desde}">${fechaCompleta(desde.anio, desde.mes, desde.dia)}</time> al <time datetime="${jurisdiccion.invierno.hasta}">${fechaCompleta(hasta.anio, hasta.mes, hasta.dia)}</time> y el fin anunciado es el <time datetime="${jurisdiccion.fin}">${fechaCompleta(fin.anio, fin.mes, fin.dia)}</time>. Lo difundió la prensa el 15 de diciembre de 2026 y está pendiente de confirmación oficial.`;
	}
	if (provincia.slug === 'jujuy' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const inicio = partesIso(jurisdiccion.inicio);
		const fin = partesIso(jurisdiccion.fin);
		const desde = partesIso(jurisdiccion.invierno.desde);
		const hasta = partesIso(jurisdiccion.invierno.hasta);
		return `En Jujuy las clases ${anio} empiezan el <time datetime="${jurisdiccion.inicio}">${fechaCompleta(inicio.anio, inicio.mes, inicio.dia)}</time>, anunciado por la ministra Daniela Teseira. El receso previsto es del <time datetime="${jurisdiccion.invierno.desde}">${fechaCompleta(desde.anio, desde.mes, desde.dia)}</time> al <time datetime="${jurisdiccion.invierno.hasta}">${fechaCompleta(hasta.anio, hasta.mes, hasta.dia)}</time> y el fin anunciado es el <time datetime="${jurisdiccion.fin}">${fechaCompleta(fin.anio, fin.mes, fin.dia)}</time>. Todavía no hay resolución.`;
	}
	if (fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio) {
		const inicio = partesIso(jurisdiccion.inicio);
		const invierno =
			jurisdiccion.invierno.desde && !jurisdiccion.invierno.hasta
				? ` El receso de invierno está previsto desde el <time datetime="${jurisdiccion.invierno.desde}">${fechaCompleta(partesIso(jurisdiccion.invierno.desde).anio, partesIso(jurisdiccion.invierno.desde).mes, partesIso(jurisdiccion.invierno.desde).dia)}</time>.`
				: !jurisdiccion.invierno.desde && !jurisdiccion.invierno.hasta
					? ' El receso de invierno no se anunció.'
					: '';
		const fin = jurisdiccion.fin ? '' : ' El fin del ciclo está a definir.';
		return `En ${lugar} las clases ${anio} empiezan el <time datetime="${jurisdiccion.inicio}">${fechaCompleta(inicio.anio, inicio.mes, inicio.dia)}</time>, anunciado por el ${ministerioDe(provincia)}.${invierno}${fin} Todavía no hay resolución.`;
	}
	if (jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const inicio = partesIso(jurisdiccion.inicio);
		const fin = partesIso(jurisdiccion.fin);
		const desde = partesIso(jurisdiccion.invierno.desde);
		const hasta = partesIso(jurisdiccion.invierno.hasta);
		return `En ${lugar} las clases ${anio} empiezan el <time datetime="${jurisdiccion.inicio}">${fechaCompleta(inicio.anio, inicio.mes, inicio.dia)}</time> y terminan el <time datetime="${jurisdiccion.fin}">${fechaCompleta(fin.anio, fin.mes, fin.dia)}</time>. Las vacaciones de invierno son del <time datetime="${jurisdiccion.invierno.desde}">${fechaCompleta(desde.anio, desde.mes, desde.dia)}</time> al <time datetime="${jurisdiccion.invierno.hasta}">${fechaCompleta(hasta.anio, hasta.mes, hasta.dia)}</time>.`;
	}
	const en = provincia.slug === 'caba' || provincia.slug === 'buenos-aires' ? lugar : nombreCalendario(provincia);
	return `Las clases ${anio} en ${en} todavía no tienen fecha oficial: ${sujetoOrganismo(provincia)} aún no publicó el calendario. Abajo están los feriados nacionales ${anio} ya confirmados por ley.`;
}

export function etiquetaFeriado(feriado: FeriadoCalculado): string {
	const cuando = fechaCompleta(feriado.anio, feriado.mes, feriado.dia);
	const traslado = feriado.trasladadoDesde ? `, trasladado del ${fechaDiaMes(feriado.trasladadoDesde.dia, feriado.trasladadoDesde.mes)}` : '';
	const clase = feriado.noLaborable ? ' (día no laborable)' : '';
	return `${cuando}${traslado}${clase}`;
}

export function feriadosNacionales(anio: number): FeriadoCalculado[] {
	return feriadosDelAnio(anio);
}

export function notaPuentes(anio: number): string | null {
	if (puentesDelAnio(anio).length > 0) return null;
	return `Los feriados puente ${anio} se definen por decreto y se agregan cuando se publiquen.`;
}

function listaFeriados(anio: number): string {
	return feriadosDelAnio(anio)
		.map((feriado) => `${etiquetaFeriado(feriado)}: ${feriado.titulo}`)
		.join('. ');
}

/** Una sola fecha de jurisdicción, repetida por nivel. Si no es oficial, las tres quedan a confirmar. */
export function cuadroBuenosAires(jurisdiccion: Jurisdiccion) {
	const oficial = jurisdiccion.estado === 'oficial';
	const inicio = fechaTarjeta(oficial ? jurisdiccion.inicio : null);
	const invierno = rangoTarjeta(oficial ? jurisdiccion.invierno.desde : null, oficial ? jurisdiccion.invierno.hasta : null);
	const fin = fechaTarjeta(oficial ? jurisdiccion.fin : null);
	return [
		{ clave: 'Inicio de clases', inicial: inicio, primaria: inicio, secundaria: inicio },
		{ clave: 'Vacaciones de invierno', inicial: invierno, primaria: invierno, secundaria: invierno },
		{ clave: 'Fin de clases', inicial: fin, primaria: fin, secundaria: fin },
	];
}

/** Respuesta directa bajo el H1 de la Provincia de Buenos Aires. 40 a 60 palabras si la DGCyE no publicó. */
export function introBuenosAires(jurisdiccion: Jurisdiccion, anio: number): string {
	if (jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las clases ${anio} en la Provincia de Buenos Aires empiezan el ${fechaSinAnio(jurisdiccion.inicio)}, el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y terminan el ${fechaSinAnio(jurisdiccion.fin)}, según el anexo del CFE del 17 de diciembre de 2026. abc.gob.ar todavía muestra el calendario 2026.`;
	}
	return `¿Cuándo empiezan las clases en ${anio} en la Provincia de Buenos Aires? La Dirección General de Cultura y Educación (DGCyE) todavía no publicó el calendario oficial. No hay fecha de inicio, de vacaciones de invierno ni de fin de clases, tampoco por nivel. Esta página no adelanta fechas estimadas.`;
}

export function preguntasBuenosAires(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const oficial = jurisdiccion.estado === 'oficial';
	const caba = `La Ciudad Autónoma de Buenos Aires tiene otro calendario: <a href="/calendario-escolar-${anio}/caba/">calendario escolar ${anio} de CABA</a>.`;
	const fuenteCfe = jurisdiccion.fuente ?? 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf';
	const inicio =
		oficial && jurisdiccion.inicio
			? `El ciclo lectivo ${anio} en la Provincia de Buenos Aires empieza el ${fechaTarjeta(jurisdiccion.inicio)}, según el anexo del CFE del 17 de diciembre de 2026. ${caba}`
			: `La DGCyE todavía no publicó el inicio del ciclo lectivo ${anio} en la Provincia de Buenos Aires. No hay una fecha oficial ni una estimada. ${caba}`;
	const invierno =
		oficial && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta
			? `Las vacaciones de invierno ${anio} en la Provincia de Buenos Aires van del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, según el anexo del CFE. La fuente es el <a href="${fuenteCfe}" rel="noopener noreferrer">PDF de la Resolución CFE N.º 529/26</a>.`
			: `Las vacaciones de invierno ${anio} en la Provincia de Buenos Aires las fija la DGCyE. Todavía no hay fechas oficiales ni estimadas.`;
	const fin =
		oficial && jurisdiccion.fin
			? `Las clases ${anio} en la Provincia de Buenos Aires terminan el ${fechaTarjeta(jurisdiccion.fin)}, según el anexo del CFE. El anexo no distingue el fin de inicial, primaria y secundaria, y no trae fecha de presentación de docentes.`
			: `La DGCyE todavía no publicó cuándo terminan las clases ${anio}, ni el fin por nivel (inicial, primaria y secundaria). En el cuadro figuran como a confirmar.`;
	return [
		{ q: `¿Cuándo empieza el ciclo lectivo ${anio} en PBA?`, a: inicio },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Buenos Aires?`, a: invierno },
		{ q: `¿Cuándo terminan las clases ${anio}?`, a: fin },
	];
}

/** Respuesta directa bajo el H1 de CABA. 40 a 60 palabras si el ministerio porteño no publicó la Agenda Educativa. */
export function introCaba(jurisdiccion: Jurisdiccion, anio: number, actualizado?: string): string {
	if (
		jurisdiccion.estado === 'oficial' &&
		jurisdiccion.inicio &&
		jurisdiccion.fin &&
		jurisdiccion.invierno.desde &&
		jurisdiccion.invierno.hasta
	) {
		const secundario = jurisdiccion.inicioSecundario ? fechaSinAnio(jurisdiccion.inicioSecundario) : null;
		const nivel = secundario
			? `empiezan el ${fechaSinAnio(jurisdiccion.inicio)} en nivel inicial y primario, y el ${secundario} en secundario`
			: `empiezan el ${fechaSinAnio(jurisdiccion.inicio)}`;
		const docentes = jurisdiccion.vueltaDocentes
			? ` Los docentes vuelven a las escuelas el ${fechaDiaMes(partesIso(jurisdiccion.vueltaDocentes).dia, partesIso(jurisdiccion.vueltaDocentes).mes)}.`
			: '';
		const fuente = actualizado ? ` Fuente: Gobierno de la Ciudad, ${fechaBarra(actualizado)}.` : '';
		return `Las clases ${anio} en la Ciudad de Buenos Aires ${nivel}. El receso de invierno es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, y el ciclo lectivo termina el ${fechaSinAnio(jurisdiccion.fin)}.${docentes}${fuente}`;
	}
	return `La Agenda Educativa es el calendario oficial de la Ciudad de Buenos Aires. ¿Cuándo empiezan las clases en ${anio}? El Ministerio de Educación porteño todavía no publicó la Agenda Educativa ${anio}. No hay fecha de inicio ni de vacaciones de invierno, y esta página no adelanta fechas estimadas.`;
}

export function inviernoCaba(jurisdiccion: Jurisdiccion, anio: number): string {
	if (jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en CABA van del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, según la Agenda Educativa publicada por el Ministerio de Educación porteño.`;
	}
	return `Las vacaciones de invierno ${anio} en CABA todavía no tienen fecha. El Ministerio de Educación porteño no publicó la Agenda Educativa ${anio}, y esta página no muestra un receso estimado.`;
}

export function preguntasCaba(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const oficial = jurisdiccion.estado === 'oficial';
	const provincia = `La Provincia de Buenos Aires tiene otro calendario: <a href="/calendario-escolar-${anio}/buenos-aires/">calendario escolar ${anio} de la Provincia de Buenos Aires</a>.`;
	if (oficial && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const inicio = `Las clases ${anio} en CABA empiezan el ${fechaSinAnio(jurisdiccion.inicio)} en nivel inicial y primario. ${provincia}`;
		const secundario = jurisdiccion.inicioSecundario
			? `El secundario ${anio} en CABA empieza el ${fechaSinAnio(jurisdiccion.inicioSecundario)}.`
			: `La resolución cargada no publica un inicio distinto para el secundario. ${jurisdiccion.notas ?? ''}`.trim();
		const invierno = `Las vacaciones de invierno ${anio} en CABA van del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, según la Agenda Educativa.`;
		const fin = `Las clases ${anio} en CABA terminan el ${fechaSinAnio(jurisdiccion.fin)}.`;
		const docentes = jurisdiccion.vueltaDocentes
			? `Los docentes vuelven a las escuelas el ${fechaDiaMes(partesIso(jurisdiccion.vueltaDocentes).dia, partesIso(jurisdiccion.vueltaDocentes).mes)} de ${partesIso(jurisdiccion.vueltaDocentes).anio}.`
			: (jurisdiccion.notas ?? 'La resolución cargada no fecha la vuelta de los docentes.');
		return [
			{ q: `¿Cuándo empiezan las clases ${anio} en CABA?`, a: inicio },
			{ q: `¿Cuándo empieza el secundario ${anio} en CABA?`, a: secundario },
			{ q: `¿Cuándo son las vacaciones de invierno ${anio} en CABA?`, a: invierno },
			{ q: `¿Cuándo terminan las clases ${anio} en CABA?`, a: fin },
			{ q: `¿Cuándo vuelven los docentes en ${anio}?`, a: docentes },
		];
	}
	const queEs = `Es el nombre oficial del calendario escolar de la Ciudad de Buenos Aires. La publica el Ministerio de Educación porteño. La Agenda Educativa ${anio} todavía no salió, así que esta página no muestra fechas como oficiales. ${provincia}`;
	const inicio = `El Ministerio de Educación porteño todavía no publicó el inicio de clases ${anio}. No hay una fecha oficial ni una estimada.`;
	const invierno = `Todavía no hay fechas oficiales de las vacaciones de invierno ${anio} en CABA. El ministerio no publicó la Agenda Educativa ${anio}, y esta página no estima el receso.`;
	return [
		{ q: `¿Qué es la Agenda Educativa ${anio}?`, a: queEs },
		{ q: `¿Cuándo empiezan las clases ${anio} en CABA?`, a: inicio },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en CABA?`, a: invierno },
	];
}

/** Respuesta directa bajo el H1 de Córdoba cuando la Resolución 197/2026 está cargada. */
export function introCordoba(jurisdiccion: Jurisdiccion, anio: number): string {
	if (jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las clases ${anio} en Córdoba comienzan el ${fechaSinAnio(jurisdiccion.inicio)} y terminan el ${fechaSinAnio(jurisdiccion.fin)}. Las vacaciones de invierno son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución 197/2026 del Ministerio de Educación.`;
	}
	return `¿Cuándo empiezan las clases en ${anio} en Córdoba? El Ministerio de Educación de Córdoba todavía no publicó el calendario oficial. No hay fecha de inicio, de vacaciones de invierno ni de fin de clases. Esta página no adelanta fechas estimadas.`;
}

export function preguntasCordoba(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const oficial = jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta;
	if (!oficial || !jurisdiccion.inicio || !jurisdiccion.fin || !jurisdiccion.invierno.desde || !jurisdiccion.invierno.hasta) {
		return preguntasGenericas(provincias.find((provincia) => provincia.slug === 'cordoba')!, jurisdiccion, anio);
	}
	const docentes = jurisdiccion.vueltaDocentes
		? `Los docentes y directivos se reincorporan el ${fechaSinAnio(jurisdiccion.vueltaDocentes)} de ${partesIso(jurisdiccion.vueltaDocentes).anio}.`
		: 'La resolución cargada no fecha la vuelta de los docentes.';
	const vueltaClases = anio === 2027 ? ` Las clases vuelven el ${fechaSinAnio(VUELTA_CORDOBA_2027)}.` : '';
	return [
		{
			q: `¿Cuándo empiezan las clases ${anio} en Córdoba?`,
			a: `Las clases ${anio} en Córdoba empiezan el ${fechaSinAnio(jurisdiccion.inicio)} para Inicial, Primario, Secundario y modalidades, según la Resolución 197/2026.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Córdoba?`,
			a: `Las vacaciones de invierno ${anio} en Córdoba son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}.${vueltaClases}`,
		},
		{
			q: `¿Cuándo terminan las clases ${anio} en Córdoba?`,
			a: `Las clases ${anio} en Córdoba terminan el ${fechaSinAnio(jurisdiccion.fin)}, según la Resolución 197/2026.`,
		},
		{ q: '¿Cuándo vuelven los docentes?', a: docentes },
		{
			q: '¿Cuántos días de clase hay?',
			a: `El calendario escolar ${anio} de Córdoba fija un mínimo de 190 días de clase, según la Resolución 197/2026.`,
		},
	];
}

/** Respuesta directa bajo el H1. 40 a 60 palabras si el organismo todavía no publicó fechas. */
export function introProvincia(provincia: Provincia, jurisdiccion: Jurisdiccion, anio: number): string {
	const lugar = lugarCalendario(provincia);
	const sujeto = sujetoOrganismo(provincia);
	if (provincia.slug === 'mendoza' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const fin = partesIso(jurisdiccion.fin);
		return `¿Cuándo empiezan las clases en Mendoza ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, según la Resolución 7715-DGE de la Dirección General de Escuelas (DGE). El receso de invierno es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el ciclo lectivo termina el ${fechaDiaMes(fin.dia, fin.mes)}. Son 190 días de clase.`;
	}
	if (provincia.slug === 'mendoza' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const fin = partesIso(jurisdiccion.fin);
		return `¿Cuándo empiezan las clases en Mendoza ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, anunciado por la ${ministerioDe(provincia)}. El receso de invierno es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el ciclo lectivo termina el ${fechaDiaMes(fin.dia, fin.mes)}. Son 190 días de clase. La resolución no está en mendoza.edu.ar. Fuente: Los Andes y MDZ. Actualizado: 30/11/2026.`;
	}
	if (provincia.slug === 'jujuy' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las clases ${anio} en Jujuy empiezan el ${fechaSinAnio(jurisdiccion.inicio)}, el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y terminan el ${fechaSinAnio(jurisdiccion.fin)}, según el anexo del CFE del 17 de diciembre de 2026. Los docentes vuelven el 15 de febrero, según el anuncio previo de la ministra Daniela Teseira.`;
	}
	if (provincia.slug === 'jujuy' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `¿Cuándo empiezan las clases en Jujuy ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, anunciado por la ministra Daniela Teseira el 5 de diciembre de 2026 en Canal 7. Los docentes vuelven el 15 de febrero. El receso previsto es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}. Todavía no hay resolución.`;
	}
	if (provincia.slug === 'la-pampa' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las clases ${anio} en La Pampa empiezan el ${fechaSinAnio(jurisdiccion.inicio)} en todos los niveles, el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y terminan el ${fechaSinAnio(jurisdiccion.fin)}, según el anexo del CFE del 17 de diciembre de 2026. El Ministerio lo había anunciado el 9 de diciembre de 2026.`;
	}
	if (provincia.slug === 'la-pampa' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `¿Cuándo empiezan las clases en La Pampa ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en todos los niveles, anunciado por el Ministerio de Educación el 9 de diciembre de 2026. El receso previsto es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}. El documento completo todavía no se publicó y no hay resolución.`;
	}
	if (provincia.slug === 'san-juan' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const secundario = jurisdiccion.inicioSecundario ? fechaSinAnio(jurisdiccion.inicioSecundario) : 'miércoles 3 de marzo';
		return `Las clases ${anio} en San Juan empiezan el ${fechaSinAnio(jurisdiccion.inicio)} en Inicial, Primaria y Especial; el secundario, el ${secundario}. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el fin, el ${fechaSinAnio(jurisdiccion.fin)}, según el anexo del CFE del 17 de diciembre de 2026.`;
	}
	if (provincia.slug === 'san-juan' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const secundario = jurisdiccion.inicioSecundario ? fechaSinAnio(jurisdiccion.inicioSecundario) : 'miércoles 3 de marzo';
		return `¿Cuándo empiezan las clases en San Juan ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)} en Inicial, Primaria y Especial; el secundario, el ${secundario}. Código Docente difundió el 10 de diciembre de 2026 la Res. 23745-ME-2026. Receso del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y fin el ${fechaSinAnio(jurisdiccion.fin)}. Figura como anunciada: el Ministerio todavía no la publicó.`;
	}
	if (provincia.slug === 'la-rioja' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las clases ${anio} en La Rioja empiezan el ${fechaSinAnio(jurisdiccion.inicio)}, en Inicial, Primario, Secundario y modalidades especiales, según la Resolución Ministerial Nº 2942. El receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el período escolar termina el ${fechaSinAnio(jurisdiccion.fin)}. El Nivel Superior empieza el ${fechaSinAnio('2027-03-15')}.`;
	}
	if (provincia.slug === 'la-rioja' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `¿Cuándo empiezan las clases en La Rioja ${anio}? El inicio anunciado es el ${fechaTarjeta(jurisdiccion.inicio)}, difundido por la prensa el 15 de diciembre de 2026. El invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el fin es el ${fechaSinAnio(jurisdiccion.fin)}. Pendiente de confirmación oficial.`;
	}
	if (provincia.slug === 'santa-fe' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `¿Cuándo empiezan las clases en Santa Fe ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en Inicial, Primario y Especial, según el Ministerio de Educación. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}. Son 190 días de clase. El ministro José Goity lo anunció el 11 de diciembre de 2026.`;
	}
	if (provincia.slug === 'corrientes' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio) {
		return `¿Cuándo empiezan las clases en Corrientes ${anio}? El <time datetime="${jurisdiccion.inicio}">${fechaTarjeta(jurisdiccion.inicio)}</time>, en toda la provincia. Lo confirmó la ministra de Educación, CPN Ana Miño, el 1 de diciembre de 2026 en una entrevista con Cadena de Radios. No se anunciaron el receso de invierno, el fin del ciclo ni la vuelta de los docentes, y todavía no hay resolución ni calendario oficial.`;
	}
	if (provincia.slug === 'tucuman' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las clases ${anio} en Tucumán empiezan el ${fechaSinAnio(jurisdiccion.inicio)}, el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y terminan el ${fechaSinAnio(jurisdiccion.fin)}, según el anexo del CFE del 17 de diciembre de 2026. La ministra Susana Montaldo había anunciado el inicio el 3 de noviembre de 2026.`;
	}
	if (provincia.slug === 'tucuman' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio && !jurisdiccion.fin) {
		return `¿Cuándo empiezan las clases ${anio} en Tucumán? El ${fechaTarjeta(jurisdiccion.inicio)}, anunciado por la ministra Susana Montaldo el 3 de noviembre de 2026. El receso de invierno no se anunció. El fin del ciclo lectivo está a definir. El 18 de diciembre es el cierre de 2026, no el fin de 2027. Todavía no hay resolución.`;
	}
	if (provincia.slug === 'san-luis' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const docentes = jurisdiccion.vueltaDocentes ? ` Los docentes se presentan el ${fechaSinAnio(jurisdiccion.vueltaDocentes)}.` : '';
		return `¿Cuándo empiezan las clases en San Luis ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, para Inicial, Primario y Secundario, según el Decreto N.º 16807/2026. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}.${docentes} El feriado del 9 de julio queda fuera del receso.`;
	}
	if (provincia.slug === 'catamarca' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `¿Cuándo empiezan las clases en Catamarca ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en el período común de Inicial, Primario y Secundario, según la Resolución RES-2026-34-E-CAT-SGE#MET. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}. El período especial empieza el 18 de enero.`;
	}
	if (provincia.slug === 'chubut' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `¿Cuándo empiezan las clases en Chubut ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en el período común de Inicial, Primario, Secundario y Superior, según la Resolución ME N.º 755/26. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las actividades terminan el ${fechaSinAnio(jurisdiccion.fin)}. Son 186 días de clase. El período especial empieza el 25 de enero.`;
	}
	if (provincia.slug === 'santa-cruz' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const docentes = jurisdiccion.vueltaDocentes ? ` Los docentes se presentan el ${fechaSinAnio(jurisdiccion.vueltaDocentes)}.` : '';
		return `¿Cuándo empiezan las clases en Santa Cruz ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en Inicial, Primario, Secundario y modalidades, según el Acuerdo CPE N.º 262/26. El receso de invierno es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el término lectivo termina el ${fechaSinAnio(jurisdiccion.fin)}.${docentes}`;
	}
	if (provincia.slug === 'entre-rios' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const docentes = jurisdiccion.vueltaDocentes ? ` Los docentes se presentan el ${fechaSinAnio(jurisdiccion.vueltaDocentes)}.` : '';
		return `¿Cuándo empiezan las clases en Entre Ríos ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en Inicial, Primario y Secundario, según la Resolución CGE N.º 2242. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}.${docentes}`;
	}
	if (provincia.slug === 'corrientes' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const docentes = jurisdiccion.vueltaDocentes ? ` Los docentes se presentan el ${fechaSinAnio(jurisdiccion.vueltaDocentes)}.` : '';
		return `¿Cuándo empiezan las clases en Corrientes ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en Inicial, Primario y Secundario, según la Resolución Ministerial N.º 4379/26. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}.${docentes}`;
	}
	if (provincia.slug === 'misiones' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const docentes = jurisdiccion.vueltaDocentes ? ` Los docentes se presentan el ${fechaSinAnio(jurisdiccion.vueltaDocentes)}.` : '';
		return `¿Cuándo empiezan las clases en Misiones ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en Inicial, Primario, Secundario y modalidades, según la Resolución N.º 821/26 y la Resolución CGE N.º 8053/26. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el cierre administrativo es el ${fechaSinAnio(jurisdiccion.fin)}.${docentes}`;
	}
	if (provincia.slug === 'salta' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `¿Cuándo empiezan las clases en Salta ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en el régimen común de Inicial, Primaria, Secundaria y modalidades, según la Resolución N.º 093/26. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}. Son 190 días efectivos. El régimen de verano empieza el 23 de agosto.`;
	}
	if (provincia.slug === 'rio-negro' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `¿Cuándo empiezan las clases en Río Negro ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en el período común, según la Resolución N.º 6550/26 del Consejo Provincial de Educación. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y el ciclo termina el ${fechaSinAnio(jurisdiccion.fin)}. El período RIE empieza el 16 de febrero.`;
	}
	if (provincia.slug === 'chaco' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const secundario = jurisdiccion.inicioSecundario ? fechaSinAnio(jurisdiccion.inicioSecundario) : 'martes 9 de marzo';
		return `¿Cuándo empiezan las clases en Chaco ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)} en Primario, según la Resolución N.º 6188-26. Inicial empieza el ${fechaSinAnio('2027-03-02')}, Secundario el ${secundario} y Superior el ${fechaSinAnio('2027-04-05')}. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}.`;
	}
	if (provincia.slug === 'formosa' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const docentes = jurisdiccion.vueltaDocentes ? ` Los docentes se presentan el ${fechaSinAnio(jurisdiccion.vueltaDocentes)}.` : '';
		return `¿Cuándo empiezan las clases en Formosa ${anio}? El ${fechaSinAnio(jurisdiccion.inicio)}, en Inicial, Primario y Secundario, según la Resolución N.º 3963/26. El receso es del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y las clases terminan el ${fechaSinAnio(jurisdiccion.fin)}.${docentes} El Nivel Superior empieza el ${fechaSinAnio('2027-03-15')}.`;
	}
	if (provincia.slug === 'neuquen' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las clases ${anio} en Neuquén empiezan el ${fechaSinAnio(jurisdiccion.inicio)}, el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y terminan el ${fechaSinAnio(jurisdiccion.fin)}, según el anexo del CFE del 17 de diciembre de 2026. El sitio provincial todavía muestra el calendario 2026-2027.`;
	}
	if (provincia.slug === 'tierra-del-fuego' && jurisdiccion.estado === 'oficial' && jurisdiccion.inicio && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las clases ${anio} en Tierra del Fuego empiezan el ${fechaSinAnio(jurisdiccion.inicio)}, el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} y terminan el ${fechaSinAnio(jurisdiccion.fin)}, según el anexo del CFE del 17 de diciembre de 2026. El anexo marca el receso del 12 al 30 de julio.`;
	}
	if (provincia.slug === 'santiago-del-estero' && fechasAnunciadas(jurisdiccion) && jurisdiccion.inicio && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las clases ${anio} en Santiago del Estero empiezan el ${fechaSinAnio(jurisdiccion.inicio)} y el receso de invierno va del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026. El fin queda a confirmar: el anexo imprime «17/12/2007».`;
	}
	if (jurisdiccion.estado === 'oficial' && jurisdiccion.inicio) {
		return `¿Cuándo empiezan las clases en ${anio} en ${lugar}? ${sujeto} fijó el inicio el ${fechaTarjeta(jurisdiccion.inicio)}. En esta página están las vacaciones de invierno y el fin de clases de ese calendario oficial. No se adelantan fechas de otra fuente.`;
	}
	return `¿Cuándo empiezan las clases en ${anio} en ${lugar}? ${sujeto} todavía no publicó el calendario oficial. No hay fecha de inicio, de vacaciones de invierno ni de fin de clases. Esta página no adelanta fechas estimadas.`;
}

export function preguntasProvincia(provincia: Provincia, jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	if (provincia.slug === 'buenos-aires') return preguntasBuenosAires(jurisdiccion, anio);
	if (provincia.slug === 'caba') return preguntasCaba(jurisdiccion, anio);
	if (provincia.slug === 'cordoba' && jurisdiccion.estado === 'oficial') return preguntasCordoba(jurisdiccion, anio);
	if (provincia.slug === 'mendoza' && (jurisdiccion.estado === 'oficial' || fechasAnunciadas(jurisdiccion))) return preguntasMendoza(jurisdiccion, anio);
	if (provincia.slug === 'santa-fe' && jurisdiccion.estado === 'oficial') return preguntasSantaFe(jurisdiccion, anio);
	if (provincia.slug === 'corrientes' && (jurisdiccion.estado === 'oficial' || fechasAnunciadas(jurisdiccion))) return preguntasCorrientes(jurisdiccion, anio);
	if (provincia.slug === 'entre-rios' && jurisdiccion.estado === 'oficial') return preguntasEntreRios(jurisdiccion, anio);
	if (provincia.slug === 'san-luis' && jurisdiccion.estado === 'oficial') return preguntasSanLuis(jurisdiccion, anio);
	if (provincia.slug === 'tucuman' && (jurisdiccion.estado === 'oficial' || fechasAnunciadas(jurisdiccion))) return preguntasTucuman(jurisdiccion, anio);
	if (provincia.slug === 'jujuy' && (jurisdiccion.estado === 'oficial' || fechasAnunciadas(jurisdiccion))) return preguntasJujuy(jurisdiccion, anio);
	if (provincia.slug === 'la-pampa' && (jurisdiccion.estado === 'oficial' || fechasAnunciadas(jurisdiccion))) return preguntasLaPampa(jurisdiccion, anio);
	if (provincia.slug === 'san-juan' && (jurisdiccion.estado === 'oficial' || fechasAnunciadas(jurisdiccion))) return preguntasSanJuan(jurisdiccion, anio);
	if (provincia.slug === 'neuquen' && jurisdiccion.estado === 'oficial') return preguntasNeuquen(jurisdiccion, anio);
	if (provincia.slug === 'tierra-del-fuego' && jurisdiccion.estado === 'oficial') return preguntasTierraDelFuego(jurisdiccion, anio);
	if (provincia.slug === 'santiago-del-estero' && fechasAnunciadas(jurisdiccion)) return preguntasSantiagoDelEstero(jurisdiccion, anio);
	if (provincia.slug === 'la-rioja' && (jurisdiccion.estado === 'oficial' || fechasAnunciadas(jurisdiccion))) return preguntasLaRioja(jurisdiccion, anio);
	if (provincia.slug === 'catamarca' && jurisdiccion.estado === 'oficial') return preguntasCatamarca(jurisdiccion, anio);
	if (provincia.slug === 'chubut' && jurisdiccion.estado === 'oficial') return preguntasChubut(jurisdiccion, anio);
	if (provincia.slug === 'santa-cruz' && jurisdiccion.estado === 'oficial') return preguntasSantaCruz(jurisdiccion, anio);
	if (provincia.slug === 'misiones' && jurisdiccion.estado === 'oficial') return preguntasMisiones(jurisdiccion, anio);
	if (provincia.slug === 'salta' && jurisdiccion.estado === 'oficial') return preguntasSalta(jurisdiccion, anio);
	if (provincia.slug === 'rio-negro' && jurisdiccion.estado === 'oficial') return preguntasRioNegro(jurisdiccion, anio);
	if (provincia.slug === 'chaco' && jurisdiccion.estado === 'oficial') return preguntasChaco(jurisdiccion, anio);
	if (provincia.slug === 'formosa' && jurisdiccion.estado === 'oficial') return preguntasFormosa(jurisdiccion, anio);
	return preguntasGenericas(provincia, jurisdiccion, anio);
}

export function keywordsCorrientes(anio: number): string[] {
	return [
		`cuando empiezan las clases en corrientes ${anio}`,
		`inicio de clases ${anio} corrientes`,
		`calendario escolar ${anio} corrientes`,
		`vacaciones de invierno ${anio} corrientes`,
		'resolución 4379/26',
	];
}

export function keywordsMisiones(anio: number): string[] {
	return [
		`cuando empiezan las clases en misiones ${anio}`,
		`calendario escolar ${anio} misiones`,
		`inicio de clases ${anio} misiones`,
		`vacaciones de invierno ${anio} misiones`,
		'resolución 821/26',
		'resolución cge 8053/26',
	];
}

export function keywordsSalta(anio: number): string[] {
	return [
		`cuando empiezan las clases en salta ${anio}`,
		`calendario escolar ${anio} salta`,
		`inicio de clases ${anio} salta`,
		`vacaciones de invierno ${anio} salta`,
		'resolución 093/26',
	];
}

export function keywordsSantaFe(anio: number): string[] {
	return [
		`cuando empiezan las clases en santa fe ${anio}`,
		`calendario escolar ${anio} santa fe`,
		`inicio de clases ${anio} santa fe`,
		`vacaciones de invierno ${anio} santa fe`,
		`ciclo lectivo ${anio} santa fe`,
	];
}

export function keywordsChaco(anio: number): string[] {
	return [
		`cuando empiezan las clases en chaco ${anio}`,
		`calendario escolar ${anio} chaco`,
		`inicio de clases ${anio} chaco`,
		`vacaciones de invierno ${anio} chaco`,
		'resolución 6188-26',
	];
}

export function keywordsFormosa(anio: number): string[] {
	return [
		`cuando empiezan las clases en formosa ${anio}`,
		`calendario escolar ${anio} formosa`,
		`inicio de clases ${anio} formosa`,
		`vacaciones de invierno ${anio} formosa`,
		'resolución 3963/26',
	];
}

export function keywordsRioNegro(anio: number): string[] {
	return [
		`cuando empiezan las clases en rio negro ${anio}`,
		`calendario escolar ${anio} rio negro`,
		`inicio de clases ${anio} rio negro`,
		`vacaciones de invierno ${anio} rio negro`,
		'resolución 6550/26',
	];
}

export function keywordsEntreRios(anio: number): string[] {
	return [
		`cuando empiezan las clases en entre rios ${anio}`,
		`calendario escolar ${anio} entre rios`,
		`inicio de clases ${anio} entre rios`,
		`vacaciones de invierno ${anio} entre rios`,
		'resolución cge 2242',
	];
}

export function keywordsSanLuis(anio: number): string[] {
	return [
		`cuando empiezan las clases en san luis ${anio}`,
		`calendario escolar ${anio} san luis`,
		`inicio de clases ${anio} san luis`,
		`vacaciones de invierno ${anio} san luis`,
		`ciclo lectivo ${anio} san luis`,
		'decreto 16807/2026',
	];
}

export function keywordsSanJuan(anio: number): string[] {
	return [
		`cuando empiezan las clases en san juan ${anio}`,
		`calendario escolar ${anio} san juan`,
		`inicio de clases ${anio} san juan`,
		`vacaciones de invierno ${anio} san juan`,
		'resolución 23745-me-2026',
		'anexo cfe 529/26',
	];
}

export function keywordsLaRioja(anio: number): string[] {
	return [
		`cuando empiezan las clases en la rioja ${anio}`,
		`calendario escolar ${anio} la rioja`,
		`inicio de clases ${anio} la rioja`,
		`vacaciones de invierno ${anio} la rioja`,
		`ciclo lectivo ${anio} la rioja`,
		'resolución ministerial 2942',
	];
}

export function keywordsLaPampa(anio: number): string[] {
	return [
		`cuando empiezan las clases en la pampa ${anio}`,
		`calendario escolar ${anio} la pampa`,
		`inicio de clases ${anio} la pampa`,
		`vacaciones de invierno ${anio} la pampa`,
		`ciclo lectivo ${anio} la pampa`,
		'anexo cfe 529/26',
	];
}

export function keywordsJujuy(anio: number): string[] {
	return [
		`cuando empiezan las clases en jujuy ${anio}`,
		`calendario escolar ${anio} jujuy`,
		`inicio de clases ${anio} jujuy`,
		`vacaciones de invierno ${anio} jujuy`,
		`ciclo lectivo ${anio} jujuy`,
		'anexo cfe 529/26',
	];
}

export function keywordsTucuman(anio: number): string[] {
	return [
		`ciclo lectivo ${anio} tucuman`,
		`inicio de clases ${anio} tucuman`,
		`cuando empiezan las clases ${anio} en tucuman`,
		`calendario escolar ${anio} tucuman`,
		`vacaciones de invierno ${anio} tucuman`,
		'anexo cfe 529/26',
	];
}

export function keywordsBuenosAires(anio: number): string[] {
	return [
		`inicio de clases ${anio} provincia de buenos aires`,
		`ciclo lectivo ${anio} provincia de buenos aires`,
		`calendario escolar ${anio} provincia de buenos aires`,
		`vacaciones de invierno ${anio} buenos aires`,
		'anexo cfe 529/26',
	];
}

export function keywordsNeuquen(anio: number): string[] {
	return [
		`calendario escolar ${anio} neuquen`,
		`inicio de clases ${anio} neuquen`,
		`vacaciones de invierno ${anio} neuquen`,
		`ciclo lectivo ${anio} neuquen`,
		'anexo cfe 529/26',
	];
}

export function keywordsTierraDelFuego(anio: number): string[] {
	return [
		`calendario escolar ${anio} tierra del fuego`,
		`inicio de clases ${anio} tierra del fuego`,
		`vacaciones de invierno ${anio} tierra del fuego`,
		`ciclo lectivo ${anio} tierra del fuego`,
		'anexo cfe 529/26',
	];
}

export function keywordsSantiagoDelEstero(anio: number): string[] {
	return [
		`calendario escolar ${anio} santiago del estero`,
		`inicio de clases ${anio} santiago del estero`,
		`vacaciones de invierno ${anio} santiago del estero`,
		`ciclo lectivo ${anio} santiago del estero`,
		'anexo cfe 529/26',
	];
}

export function keywordsMendoza(anio: number): string[] {
	return [
		`cuando empiezan las clases en mendoza ${anio}`,
		`calendario escolar ${anio} mendoza`,
		`inicio de clases ${anio} mendoza`,
		`receso invernal ${anio} mendoza`,
		`ciclo lectivo ${anio} mendoza`,
		'resolución 7715-dge',
	];
}

export function keywordsCatamarca(anio: number): string[] {
	return [
		`cuando empiezan las clases en catamarca ${anio}`,
		`calendario escolar ${anio} catamarca`,
		`inicio de clases ${anio} catamarca`,
		`vacaciones de invierno ${anio} catamarca`,
		'resolución res-2026-34',
	];
}

export function keywordsChubut(anio: number): string[] {
	return [
		`cuando empiezan las clases en chubut ${anio}`,
		`calendario escolar ${anio} chubut`,
		`inicio de clases ${anio} chubut`,
		`vacaciones de invierno ${anio} chubut`,
		'resolución 755/26',
	];
}

export function keywordsSantaCruz(anio: number): string[] {
	return [
		`cuando empiezan las clases en santa cruz ${anio}`,
		`calendario escolar ${anio} santa cruz`,
		`inicio de clases ${anio} santa cruz`,
		`vacaciones de invierno ${anio} santa cruz`,
		'acuerdo cpe 262/26',
	];
}

/** Hitos de la Resolución 7715-DGE. Las fechas que no entran en el JSON salen de esa norma o de 261 Noticias al citarla. */
export function hitosMendoza(jurisdiccion: Jurisdiccion): { hito: string; fecha: string; estado: string }[] {
	const oficial = jurisdiccion.estado === 'oficial' ? 'Oficial' : 'Anunciado';
	const citado = jurisdiccion.estado === 'oficial' ? '261 Noticias' : 'Anunciado';
	return [
		{
			hito: 'Presentación de lineamientos y de directivos',
			fecha: fechaTarjeta('2027-02-10'),
			estado: citado,
		},
		{
			hito: 'Jornadas institucionales de inicio',
			fecha: `${fechaTarjeta('2027-02-11')} y ${fechaTarjeta('2027-02-12')}`,
			estado: citado,
		},
		{
			hito: 'Intensificación de febrero (primario y secundario)',
			fecha: `desde el ${fechaTarjeta('2027-02-15')}`,
			estado: citado,
		},
		{
			hito: 'Inicio de clases (Inicial, Primario, Secundario, Especial, Integral y Jóvenes y Adultos)',
			fecha: fechaTarjeta(jurisdiccion.inicio),
			estado: oficial,
		},
		{
			hito: 'Inicio del Nivel Superior',
			fecha: 'del lunes 22 al martes 30 de marzo de 2027',
			estado: oficial,
		},
		{
			hito: 'Fin del primer cuatrimestre (Nivel Superior)',
			fecha: fechaTarjeta('2027-07-02'),
			estado: oficial,
		},
		{
			hito: 'Receso de invierno',
			fecha: `del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)} de 2027`,
			estado: oficial,
		},
		{
			hito: 'Inicio del segundo cuatrimestre (Nivel Superior)',
			fecha: fechaTarjeta('2027-08-09'),
			estado: oficial,
		},
		{
			hito: 'Fin del cursado regular (Nivel Superior)',
			fecha: fechaTarjeta('2027-11-19'),
			estado: oficial,
		},
		{
			hito: 'Cierre de trayectorias acreditadas',
			fecha: fechaTarjeta('2027-12-03'),
			estado: oficial,
		},
		{
			hito: 'Intensificación de saberes',
			fecha: `del ${rangoTarjeta('2027-12-06', '2027-12-17')} de 2027`,
			estado: oficial,
		},
		{
			hito: 'Fin formal del ciclo lectivo',
			fecha: fechaTarjeta(jurisdiccion.fin),
			estado: oficial,
		},
		{
			hito: 'Jornadas de culminación',
			fecha: `${fechaTarjeta('2027-12-20')} y ${fechaTarjeta('2027-12-21')}`,
			estado: citado,
		},
		{
			hito: 'Fin de actividades de docentes y equipos de gestión',
			fecha: fechaTarjeta('2027-12-22'),
			estado: citado,
		},
		{
			hito: 'Cierre de supervisores',
			fecha: fechaTarjeta('2027-12-23'),
			estado: citado,
		},
		{ hito: 'Días de clase', fecha: '190', estado: oficial },
		{ hito: 'Horas mínimas', fecha: '570 en inicial, 760 en primario y 900 en secundario', estado: oficial },
	];
}

export function preguntasMendoza(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const oficial = jurisdiccion.estado === 'oficial';
	const norma = oficial
		? 'Lo fija la Resolución 7715-DGE (RESOL-2026-7715-GDEMZA-DGE) de la Dirección General de Escuelas.'
		: 'Lo anunció la Dirección General de Escuelas (DGE) y todavía no hay resolución.';
	return [
		{
			q: `¿Cuándo empiezan las clases en Mendoza ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, para Inicial, Primario, Secundario, Especial, Integral y Jóvenes y Adultos. ${norma} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo es el receso invernal ${anio} en Mendoza?`,
			a: `El receso invernal ${anio} en Mendoza va del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Mendoza ${anio}?`,
			a: `Las trayectorias acreditadas cierran el ${fechaTarjeta('2027-12-03')}. La intensificación de saberes va del ${fechaTarjeta('2027-12-06')} al ${fechaTarjeta(jurisdiccion.fin)}, día en que termina formalmente el ciclo lectivo. ${norma}`,
		},
		{
			q: `¿Cuántos días de clase tiene el ciclo lectivo ${anio} en Mendoza?`,
			a: oficial
				? 'La Resolución 7715-DGE fija 190 días de clase. El piso mínimo es de 570 horas reloj en inicial, 760 en primario y 900 en secundario.'
				: `El anuncio de la DGE fija 190 días de clase. El piso mínimo es de 570 horas reloj en inicial, 760 en primario y 900 en secundario. ${norma}`,
		},
		{
			q: `¿Cuándo empieza el nivel superior en Mendoza ${anio}?`,
			a: `El Nivel Superior empieza entre el ${fechaTarjeta('2027-03-22')} y el ${fechaTarjeta('2027-03-30')}. El primer cuatrimestre termina el ${fechaTarjeta('2027-07-02')}, el segundo empieza el ${fechaTarjeta('2027-08-09')} y el cursado regular cierra el ${fechaTarjeta('2027-11-19')}. ${norma}`,
		},
		{
			q: `¿El 10 de febrero de ${anio} empiezan las clases de los docentes en Mendoza?`,
			a: oficial
				? `No. El 10 de febrero no es el inicio de clases de los docentes. Según <a href="https://261noticias.com/nota/dge-confirmo-calendario-escolar-2027" rel="noopener noreferrer">261 Noticias</a>, que cita la resolución 2026-7715, ese día es la presentación de los lineamientos y de los directivos en las escuelas, y de los equipos de gestión en los institutos. El 11 y el 12 de febrero son jornadas institucionales de inicio. La intensificación de febrero de primario y secundario empieza el 15 de febrero. El 20 y el 21 de diciembre son jornadas de culminación. El 22 de diciembre terminan las actividades de docentes suplentes y titulares, directivos y equipos de gestión, y el 23 de diciembre cierran los supervisores.`
				: 'No se informó cuándo vuelven los docentes. El anuncio no publica un inicio de clases docente.',
		},
	];
}

export function preguntasCatamarca(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma =
		'Lo publicó el Ministerio de Educación y Trabajo el 2 de diciembre de 2026 en el Portal del Gobierno de Catamarca. La nota cita la resolución fechada ese día. El Ancasti, Extra Catamarca y La Unión Digital quedan como respaldo de prensa y la identifican como RES-2026-34-E-CAT-SGE#MET. El texto completo todavía no está en el Boletín Oficial.';
	return [
		{
			q: `¿Cuándo empiezan las clases en Catamarca ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en el período común de Inicial, Primario y Secundario. ${norma} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Catamarca?`,
			a: `En el período común, del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. En el período especial el receso va del ${fechaTarjeta('2027-05-31')} al ${fechaTarjeta('2027-07-23')}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Catamarca ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.fin)}, en el período común y también en el período especial. Del ${fechaTarjeta('2027-12-13')} al ${fechaTarjeta('2027-12-17')} hay intensificación y evaluaciones en Primario y Secundario. Las evaluaciones de materias pendientes son del ${fechaTarjeta('2027-12-20')} al ${fechaTarjeta('2027-12-22')} y el ${fechaTarjeta('2027-12-23')} se presentan el informe de gestión y la memoria anual.`,
		},
		{
			q: `¿Cuándo vuelven los docentes en Catamarca ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.vueltaDocentes ?? null)} vuelven los docentes y auxiliares, junto con los equipos de conducción. El personal de servicios generales vuelve el ${fechaTarjeta('2027-02-10')}; esa fecha no es la vuelta de los docentes. El ${fechaTarjeta('2027-02-12')} es la jornada institucional.`,
		},
		{
			q: `¿Qué es el período especial del calendario ${anio} de Catamarca?`,
			a: `Es el cronograma de las instituciones de período especial. Las clases empiezan el ${fechaTarjeta('2027-01-18')} y el receso va del ${fechaTarjeta('2027-05-31')} al ${fechaTarjeta('2027-07-23')}. Terminan el ${fechaTarjeta(jurisdiccion.fin)}, igual que en el período común. ${norma}`,
		},
		{
			q: `¿El calendario escolar ${anio} de Catamarca ya es oficial?`,
			a: 'Sí. El Ministerio de Educación y Trabajo lo publicó el 2 de diciembre de 2026 en el Portal del Gobierno de Catamarca. La nota cita la resolución fechada ese día. El Ancasti, Extra Catamarca y La Unión Digital quedan como respaldo de prensa y la identifican como RES-2026-34-E-CAT-SGE#MET. El texto completo todavía no está en el Boletín Oficial.',
		},
	];
}

export function preguntasChubut(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma = 'Lo fija la Resolución ME N.º 755/26 del Ministerio de Educación de Chubut.';
	return [
		{
			q: `¿Cuándo empiezan las clases en Chubut ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en el período común de Inicial, Primario, Secundario y Superior. ${norma} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Chubut?`,
			a: `En el período común, del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. En el período especial de Inicial, Primario y Secundario el receso va del ${fechaTarjeta('2027-06-14')} al ${fechaTarjeta('2027-07-23')}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Chubut ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.fin)}, en el período común y también en el período especial. ${norma}`,
		},
		{
			q: `¿Cuándo vuelven los docentes en Chubut ${anio}?`,
			a: `En el período común el personal docente se presenta el ${fechaTarjeta(jurisdiccion.vueltaDocentes ?? null)}. Los supervisores y equipos directivos se presentan el ${fechaTarjeta('2027-02-10')}; esa fecha no es la vuelta de los docentes. En el período especial, supervisores y directivos el ${fechaTarjeta('2027-01-13')} y docentes el ${fechaTarjeta('2027-01-18')}.`,
		},
		{
			q: `¿Qué es el período especial del calendario ${anio} de Chubut?`,
			a: `Es el cronograma de Inicial, Primario y Secundario que empieza el ${fechaTarjeta('2027-01-25')}. Supervisores y directivos se presentan el ${fechaTarjeta('2027-01-13')}, docentes el ${fechaTarjeta('2027-01-18')} y el receso va del ${fechaTarjeta('2027-06-14')} al ${fechaTarjeta('2027-07-23')}. Las actividades terminan el ${fechaTarjeta(jurisdiccion.fin)}, igual que en el período común. ${norma}`,
		},
		{
			q: `¿Cuántos días de clase tiene el ciclo lectivo ${anio} en Chubut?`,
			a: 'La Resolución ME N.º 755/26 fija 186 días de clase. Alcanza a la gestión pública, privada y social.',
		},
	];
}

export function preguntasSantaCruz(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma = 'Lo fija el Acuerdo CPE N.º 262/26 del Consejo Provincial de Educación.';
	const pdf = 'https://noticias.santacruz.gob.ar/media/ssigallery/articulos/28582/attachments/AC%20262_26.pdf';
	return [
		{
			q: `¿Cuándo empiezan las clases en Santa Cruz ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en Inicial, Primario, Secundario y modalidades. ${norma} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Santa Cruz?`,
			a: `En el período común, del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. En El Chaltén el receso escolar va del ${fechaTarjeta('2027-07-01')} al ${fechaTarjeta('2027-07-30')}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Santa Cruz ${anio}?`,
			a: `El término lectivo termina el ${fechaTarjeta(jurisdiccion.fin)}. Ese día también se presenta la evaluación institucional y es el último día de afectación. Los actos de finalización y egreso son del ${fechaTarjeta('2027-12-14')} al ${fechaTarjeta('2027-12-16')}. ${norma}`,
		},
		{
			q: `¿Cuándo se presentan los docentes en Santa Cruz ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.vueltaDocentes ?? null)} se presentan los docentes, los equipos de conducción y los supervisores pedagógicos del período común. En El Chaltén, equipos de conducción y docentes se presentan el ${fechaTarjeta('2027-01-18')}.`,
		},
		{
			q: `¿Cómo es el calendario ${anio} de El Chaltén?`,
			a: `El Chaltén tiene período especial: la presentación de equipos de conducción y docentes es el ${fechaTarjeta('2027-01-18')}, el ciclo empieza el ${fechaTarjeta('2027-02-03')} y el receso escolar va del ${fechaTarjeta('2027-07-01')} al ${fechaTarjeta('2027-07-30')}. A partir del ${fechaTarjeta('2027-08-02')} se rige por el calendario del período común. ${norma}`,
		},
		{
			q: `¿El calendario escolar ${anio} de Santa Cruz ya es oficial?`,
			a: `Sí. El Consejo Provincial de Educación lo aprobó por unanimidad en la Sesión Ordinaria N.º 810 del 30 de noviembre de 2026, con el Acuerdo CPE N.º 262/26. Firman Verónica L. Muñoz, secretaria general, e Iris Adriana Rasgido, presidenta. El preámbulo cita el piso federal de 190 días. El texto del acuerdo está en el <a href="${pdf}" rel="noopener noreferrer">PDF del Acuerdo 262/26</a>.`,
		},
	];
}

export function preguntasEntreRios(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma = 'Lo fija la Resolución CGE N.º 2242 del Consejo General de Educación, del 3 de diciembre de 2026.';
	const pdf = 'https://cge.entrerios.gov.ar/wp-content/uploads/dlm_uploads/2026/12/Resolucion-2242_26-CGE.pdf';
	return [
		{
			q: `¿Cuándo empiezan las clases en Entre Ríos ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en Inicial, Primario y Secundario. ${norma} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Entre Ríos?`,
			a: `Del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Entre Ríos ${anio}?`,
			a: `Primario y Secundario terminan el ${fechaTarjeta(jurisdiccion.fin)}, con cierre diversificado de trayectorias. El Nivel Inicial termina el ${fechaTarjeta('2027-12-07')} y el receso de verano empieza el ${fechaTarjeta('2027-12-23')}. ${norma}`,
		},
		{
			q: `¿Cuándo vuelven los docentes en Entre Ríos ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.vueltaDocentes ?? null)} se presentan los equipos de supervisión, directivos y docentes. Las jornadas regionales de educación son el ${fechaTarjeta('2027-02-16')} y la primera jornada institucional es el ${fechaTarjeta('2027-02-26')}.`,
		},
		{
			q: `¿Cuándo empieza el nivel superior en Entre Ríos ${anio}?`,
			a: `El año académico del Nivel Superior empieza el ${fechaTarjeta('2027-03-08')} y las clases terminan el ${fechaTarjeta('2027-11-26')}. El primer cuatrimestre va del ${fechaTarjeta('2027-03-22')} al ${fechaTarjeta('2027-07-08')} y el segundo, del ${fechaTarjeta('2027-08-09')} al ${fechaTarjeta('2027-11-26')}. ${norma}`,
		},
		{
			q: `¿El calendario escolar ${anio} de Entre Ríos ya es oficial?`,
			a: `Sí. El Consejo General de Educación lo aprobó por la Resolución CGE N.º 2242, en Paraná, el 3 de diciembre de 2026. El texto está en el <a href="${pdf}" rel="noopener noreferrer">PDF de la Resolución 2242/26 CGE</a>.`,
		},
	];
}

export function preguntasMisiones(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma = 'Lo aprueba la Resolución N.º 821/26 del Ministerio de Educación, Ciencia y Tecnología y lo adhiere el Consejo General de Educación (CGE) con la Resolución N.º 8053/26.';
	const fuente = jurisdiccion.fuente ?? 'https://x.com/CGEMisiones/status/2128216451827880009';
	const prensa = 'https://revistacodigos.com/misiones-ratifico-el-calendario-escolar-2027-las-clases-comenzaran-el-1-de-marzo/';
	return [
		{
			q: `¿Cuándo empiezan las clases en Misiones ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en Nivel Inicial, Primario, Secundario y modalidades. ${norma} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Misiones?`,
			a: `Del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Misiones ${anio}?`,
			a: `Las clases regulares terminan el ${fechaTarjeta('2027-12-03')}. El cierre administrativo es el ${fechaTarjeta(jurisdiccion.fin)}. ${norma}`,
		},
		{
			q: `¿Cuándo vuelven los docentes en Misiones ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.vueltaDocentes ?? null)} se presenta el personal docente y no docente. El ${fechaTarjeta('2027-02-25')} es la primera jornada institucional PEI del CGE. Esas fechas no son el inicio de clases.`,
		},
		{
			q: `¿Cuándo empieza el nivel superior en Misiones ${anio}?`,
			a: `El Nivel Superior empieza el ${fechaTarjeta('2027-03-29')}. Esa fecha no es el inicio de Inicial, Primario, Secundario y modalidades, que es el ${fechaTarjeta(jurisdiccion.inicio)}. ${norma}`,
		},
		{
			q: `¿El calendario escolar ${anio} de Misiones ya es oficial?`,
			a: `Sí. El Ministerio de Educación, Ciencia y Tecnología lo aprobó por la Resolución N.º 821/26 y el Consejo General de Educación lo adhirió con la Resolución N.º 8053/26. El CGE lo difundió el 2 de diciembre de 2026. La placa está en el <a href="${fuente}" rel="noopener noreferrer">posteo del CGE</a>. <a href="${prensa}" rel="noopener noreferrer">Revista Códigos</a> lo publicó como respaldo de prensa. La provincia vecina está en el <a href="/calendario-escolar-${anio}/corrientes/">calendario escolar ${anio} de Corrientes</a>.`,
		},
	];
}

export function preguntasSalta(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma =
		'Lo fija la Resolución N.º 093/26 de la Coordinación Estratégica de Planeamiento y Desarrollo Educativo, publicada por el Ministerio de Educación y Cultura de Salta el 10 de diciembre de 2026.';
	const fuente =
		jurisdiccion.fuente ??
		'https://www.salta.gob.ar/prensa/noticias/calendario-escolar-2027-las-clases-comenzaran-el-1-de-marzo-y-finalizaran-el-17-de-diciembre-111522';
	return [
		{
			q: `¿Cuándo empiezan las clases en Salta ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en el régimen común de Inicial, Primaria, Secundaria y modalidades. ${norma} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Salta?`,
			a: `En el régimen común, del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Salta ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.fin)}, en el régimen común de Inicial, Primaria, Secundaria y modalidades. ${norma} Son 190 días efectivos de clase.`,
		},
		{
			q: `¿Cuándo empieza el nivel superior en Salta ${anio}?`,
			a: `El cursado del Nivel Superior va del ${fechaTarjeta('2027-03-08')} al ${fechaTarjeta('2027-12-03')}. Esas fechas no son las del régimen común, que empieza el ${fechaTarjeta(jurisdiccion.inicio)} y termina el ${fechaTarjeta(jurisdiccion.fin)}. ${norma}`,
		},
		{
			q: `¿Qué es el régimen de verano del calendario ${anio} de Salta?`,
			a: `Es el cronograma de Inicial, Primaria y Secundaria que empieza el ${fechaTarjeta('2027-08-23')} y termina el ${fechaTarjeta('2028-06-09')}. El receso de verano va del ${fechaTarjeta('2027-12-27')} al ${fechaTarjeta('2028-01-07')}. ${norma}`,
		},
		{
			q: `¿Cuántos días de clase tiene el ciclo lectivo ${anio} en Salta?`,
			a: 'La Resolución N.º 093/26 garantiza 190 días efectivos de clase. El piso mínimo federal de horas reloj es de 570 en Inicial, 760 en Primario y 900 en Secundario.',
		},
		{
			q: `¿Cuándo vuelven los docentes en Salta ${anio}?`,
			a: 'No se informó. La nota del Ministerio de Educación y Cultura de Salta del 10 de diciembre de 2026 no publica la vuelta de los docentes.',
		},
		{
			q: `¿El calendario escolar ${anio} de Salta ya es oficial?`,
			a: `Sí. El Ministerio de Educación y Cultura lo oficializó por la Resolución N.º 093/26 de la Coordinación Estratégica de Planeamiento y Desarrollo Educativo, publicada el 10 de diciembre de 2026 a las 10:58. La nota está en <a href="${fuente}" rel="noopener noreferrer">prensa de Salta</a>. La provincia vecina está en el <a href="/calendario-escolar-${anio}/jujuy/">calendario escolar ${anio} de Jujuy</a>.`,
		},
	];
}

export function preguntasRioNegro(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma = 'Lo fija la Resolución N.º 6550/26 del Consejo Provincial de Educación, publicada por el Ministerio de Educación de Río Negro el 10 de diciembre de 2026.';
	const fuente = jurisdiccion.fuente ?? 'https://educacion.rionegro.gov.ar/nota/10705';
	return [
		{
			q: `¿Cuándo empiezan las clases en Río Negro ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en el período común. El período RIE empieza el ${fechaTarjeta('2027-02-16')}. ${norma} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Río Negro?`,
			a: `En el período común, del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. En el período RIE el receso va del ${fechaTarjeta('2027-07-01')} al ${fechaTarjeta('2027-07-30')}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Río Negro ${anio}?`,
			a: `El ciclo lectivo del período común y del período RIE termina el ${fechaTarjeta(jurisdiccion.fin)}. ${norma}`,
		},
		{
			q: `¿Qué es el período RIE del calendario ${anio} de Río Negro?`,
			a: `El Receso Invernal Extendido es el cronograma que empieza el ${fechaTarjeta('2027-02-16')}. El receso va del ${fechaTarjeta('2027-07-01')} al ${fechaTarjeta('2027-07-30')} y el ciclo termina el ${fechaTarjeta(jurisdiccion.fin)}, igual que en el período común. ${norma}`,
		},
		{
			q: `¿Cuándo vuelven los docentes en Río Negro ${anio}?`,
			a: 'No se informó. La nota del Ministerio de Educación de Río Negro del 10 de diciembre de 2026 no publica la vuelta de los docentes.',
		},
		{
			q: `¿El calendario escolar ${anio} de Río Negro ya es oficial?`,
			a: `Sí. El Consejo Provincial de Educación lo aprobó por la Resolución N.º 6550/26 y el Ministerio de Educación lo publicó el 10 de diciembre de 2026. El lema es «Territorios que habitamos, historias que nos identifican, caminos que construimos, futuros que proyectamos». La nota está en <a href="${fuente}" rel="noopener noreferrer">educacion.rionegro.gov.ar</a>. La provincia vecina está en el <a href="/calendario-escolar-${anio}/chubut/">calendario escolar ${anio} de Chubut</a>.`,
		},
	];
}

export function preguntasChaco(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma = 'Lo fija la Resolución N.º 6188-26 (RES-2026-6188-29-1610) del Ministerio de Educación, Cultura, Ciencia y Tecnología del Chaco, firmada por la ministra Sofía Elizabeth Petcoff Naidenoff el 15 de diciembre de 2026 y publicada por el Centro de Documentación el 16 de diciembre de 2026.';
	const fuente = jurisdiccion.fuente ?? 'https://dirdocumentacion.educacion.chaco.gob.ar/2026/12/16/calendario-escolar-basico-2027/';
	const secundario = fechaTarjeta(jurisdiccion.inicioSecundario ?? '2027-03-09');
	return [
		{
			q: `¿Cuándo empiezan las clases en Chaco ${anio}?`,
			a: `En Chaco el ciclo lectivo ${anio} empieza el 1 de marzo en Primario (Inicial 2 de marzo, Secundario 9 de marzo, Superior 5 de abril), el receso de invierno es del 19 al 30 de julio y termina el 17 de diciembre, según la Resolución 6188-26. El inicio de Primario es el ${fechaTarjeta(jurisdiccion.inicio)}. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Chaco?`,
			a: `Del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Chaco ${anio}?`,
			a: `El ciclo lectivo termina el ${fechaTarjeta(jurisdiccion.fin)} en todos los niveles y modalidades. El período escolar, de evaluación y cierre, termina el ${fechaTarjeta('2027-12-22')}. ${norma}`,
		},
		{
			q: `¿Cuándo empieza cada nivel en Chaco ${anio}?`,
			a: `Primario y modalidades el ${fechaTarjeta(jurisdiccion.inicio)}. Inicial y modalidades el ${fechaTarjeta('2027-03-02')}. Secundario y modalidades el ${secundario}. Nivel Superior el ${fechaTarjeta('2027-04-05')}. ${norma}`,
		},
		{
			q: `¿Cuándo se presenta el personal en Chaco ${anio}?`,
			a: `El ${fechaTarjeta('2027-02-22')} es el inicio del período escolar: se presentan supervisores, personal directivo, docentes, bibliotecarios, administrativos y no docentes de todos los niveles y modalidades. ${norma}`,
		},
		{
			q: `¿El calendario escolar ${anio} de Chaco ya es oficial?`,
			a: `Sí. ${norma} La página está en el <a href="${fuente}" rel="noopener noreferrer">Centro de Documentación</a>. La provincia vecina está en el <a href="/calendario-escolar-${anio}/corrientes/">calendario escolar ${anio} de Corrientes</a>.`,
		},
	];
}

export function preguntasFormosa(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma = 'Lo fija la Resolución N.º 3963/26 del Ministerio de Cultura y Educación de Formosa, publicada el 17 de diciembre de 2026 en la cuenta oficial de Instagram.';
	const fuente = jurisdiccion.fuente ?? 'https://www.instagram.com/p/DhEggi9m_IX/';
	const docentes = fechaTarjeta(jurisdiccion.vueltaDocentes ?? '2027-02-15');
	return [
		{
			q: `¿Cuándo empiezan las clases en Formosa ${anio}?`,
			a: `En Formosa el ciclo lectivo ${anio} de Inicial, Primario y Secundario empieza el 2 de marzo, el receso de invierno es del 12 al 23 de julio y termina el 17 de diciembre, según la Resolución 3963/26. El inicio es el ${fechaTarjeta(jurisdiccion.inicio)}. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Formosa?`,
			a: `Del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, para todos los niveles. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Formosa ${anio}?`,
			a: `Inicial, Primario y Secundario terminan el ${fechaTarjeta(jurisdiccion.fin)}. El Nivel Superior termina el ${fechaTarjeta('2027-12-04')}. ${norma}`,
		},
		{
			q: `¿Cuándo empieza el Nivel Superior en Formosa ${anio}?`,
			a: `El Nivel Superior empieza el ${fechaTarjeta('2027-03-15')} y termina el ${fechaTarjeta('2027-12-04')}. Esas fechas no son las de Inicial, Primario y Secundario, que van del ${fechaTarjeta(jurisdiccion.inicio)} al ${fechaTarjeta(jurisdiccion.fin)}. ${norma}`,
		},
		{
			q: `¿Cuándo vuelven los docentes en Formosa ${anio}?`,
			a: `El ${docentes} se presentan autoridades, supervisores, directivos y docentes en las unidades educativas. Ese día también se exhiben las listas de puntaje ${anio}. La licencia anual ordinaria va del ${fechaTarjeta('2027-01-01')} al ${fechaTarjeta('2027-02-14')}. ${norma}`,
		},
		{
			q: `¿El calendario escolar ${anio} de Formosa ya es oficial?`,
			a: `Sí. ${norma} La publicación está en <a href="${fuente}" rel="noopener noreferrer">Instagram del Ministerio</a>. Como respaldo, NEA HOY lo publicó el 18 de diciembre de 2026. La página del Gobierno de Formosa todavía muestra el calendario 2026. La provincia vecina está en el <a href="/calendario-escolar-${anio}/chaco/">calendario escolar ${anio} de Chaco</a>.`,
		},
	];
}

export function preguntasCorrientes(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	if (jurisdiccion.estado === 'oficial') return preguntasCorrientesOficial(jurisdiccion, anio);
	const fuente = jurisdiccion.fuente
		? `La nota primaria está en <a href="${jurisdiccion.fuente}" rel="noopener noreferrer">Cadena de Radios</a>, del 1 de diciembre de 2026. No hay una fuente oficial del gobierno ni del Ministerio de Educación de Corrientes.`
		: 'No hay una fuente oficial del gobierno ni del Ministerio de Educación de Corrientes.';
	const inicio = jurisdiccion.inicio
		? `El <time datetime="${jurisdiccion.inicio}">${fechaTarjeta(jurisdiccion.inicio)}</time>, en toda la provincia. Lo confirmó la ministra de Educación, CPN Ana Miño, el 1 de diciembre de 2026 en una entrevista con Cadena de Radios. Todavía no hay resolución, así que no es la fecha oficial del calendario. El resto del país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`
		: `El Ministerio de Educación de Corrientes todavía no anunció el inicio de clases ${anio}.`;
	return [
		{ q: `¿Cuándo empiezan las clases en Corrientes ${anio}?`, a: inicio },
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Corrientes?`,
			a: `No se anunciaron. El receso de invierno ${anio} en Corrientes sigue sin fecha y esta página no estima un turno. Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases ${anio} en Corrientes?`,
			a: `No se anunció el fin del ciclo lectivo ${anio} en Corrientes. Tampoco se informó la vuelta de los docentes.`,
		},
		{
			q: `¿El calendario escolar ${anio} de Corrientes ya es oficial?`,
			a: 'No. La ministra Ana Miño confirmó el inicio el 1 de diciembre de 2026 en una entrevista con Cadena de Radios. No hay resolución ni calendario oficial del Ministerio de Educación de Corrientes.',
		},
		{
			q: `¿Qué feriados nacionales hay en ${anio}?`,
			a: `${listaFeriados(anio)}. Los fija la <a href="${LEY_FERIADOS}" rel="noopener noreferrer">Ley 27.399</a>. ${notaPuentes(anio) ?? ''}`,
		},
		{ q: `¿Dónde se publicó el anuncio del inicio de clases ${anio} en Corrientes?`, a: fuente },
	];
}

function preguntasCorrientesOficial(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const norma = 'Lo fija la Resolución Ministerial N.º 4379/26 del 30 de noviembre de 2026.';
	const pdf = jurisdiccion.fuente ?? 'https://superior.mec.gob.ar/documento/02-documentos/subidos/Calendario-2027.pdf';
	return [
		{
			q: `¿Cuándo empiezan las clases en Corrientes ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en Inicial, Primario y Secundario. ${norma} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Corrientes?`,
			a: `Del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, con suspensión total de actividades. Siguen los Centros de Educación Física, las escuelas agrotécnicas y las EFA. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Corrientes ${anio}?`,
			a: `El ciclo lectivo de Inicial, Primario y Secundario termina el ${fechaTarjeta(jurisdiccion.fin)}. El segundo cuatrimestre cierra el ${fechaTarjeta('2027-12-10')}. ${norma}`,
		},
		{
			q: `¿Cuándo vuelven los docentes en Corrientes ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.vueltaDocentes ?? null)} se presenta el personal docente, en la primera jornada institucional. El ${fechaTarjeta('2027-02-10')} se presenta el personal de conducción, administrativo, preceptores y docentes con funciones administrativas; esa fecha no es la vuelta de los docentes.`,
		},
		{
			q: `¿Cuándo empieza el nivel superior en Corrientes ${anio}?`,
			a: `El ciclo lectivo del Nivel Superior va del ${fechaTarjeta('2027-03-29')} al ${fechaTarjeta('2027-11-27')}. El primer cuatrimestre termina el ${fechaTarjeta('2027-07-08')} y el segundo va del ${fechaTarjeta('2027-08-23')} al ${fechaTarjeta('2027-11-27')}. Esas fechas no son las del nivel común. ${norma}`,
		},
		{
			q: `¿El calendario escolar ${anio} de Corrientes ya es oficial?`,
			a: `Sí. La ministra de Educación lo aprobó por la Resolución Ministerial N.º 4379/26, el 30 de noviembre de 2026. El texto completo está en el <a href="${pdf}" rel="noopener noreferrer">PDF del Calendario Escolar 2027</a> del Centro de Documentación de la DGES.`,
		},
	];
}

export function preguntasSanLuis(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const decreto = 'https://sanluis.gov.ar/_uploads/educacion/Decreto%20Calendario%202027.pdf';
	const calendarioUnico = 'https://sanluis.gov.ar/_uploads/educacion/Calendario%202027_100038.pdf';
	const agencia4 = 'https://agenciasanluis.com/2026/12/04/1239125-educacion-brindo-mas-detalles-sobre-el-desarrollo-del-proximo-ciclo-lectivo/';
	const agencia3 = 'https://agenciasanluis.com/2026/12/03/1238537-san-luis-ya-definio-el-calendario-escolar-2027-las-clases-comenzaran-el-24-de-febrero/';
	const fuente = jurisdiccion.fuente ?? decreto;
	const norma = 'Lo fija el Decreto N.º 16807/2026, firmado por el gobernador Claudio Poggi.';
	return [
		{
			q: `¿Cuándo empiezan las clases en San Luis ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, para Inicial, Primario y Secundario. ${norma} El 4 de diciembre de 2026 lo confirmó Raquel Acosta, directora de Educación Obligatoria. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en San Luis?`,
			a: `Del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. El feriado nacional del 9 de julio queda fuera del receso. En Inicial, el segundo tramo empieza el ${fechaSinAnio('2027-07-26')}. ${norma} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en San Luis ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.fin)} terminan las clases y las actividades docentes. El receso de verano del personal empieza el ${fechaTarjeta('2027-12-18')}. ${norma}`,
		},
		{
			q: `¿Cuándo vuelven los docentes en San Luis en ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.vueltaDocentes ?? null)} se presentan el personal docente y el personal administrativo. ${norma}`,
		},
		{
			q: `¿El calendario escolar ${anio} de San Luis ya es oficial?`,
			a: `Sí. El gobernador Claudio Poggi lo firmó por el Decreto N.º 16807/2026. El Ministerio de Educación lo publicó en el <a href="${fuente}" rel="noopener noreferrer">PDF del decreto</a>. El texto del decreto todavía no está en el Boletín Oficial: la edición N.º 16.180 del 4 de diciembre de 2026 no lo incluye. Como respaldo, la <a href="${agencia4}" rel="noopener noreferrer">Agencia de Noticias San Luis</a> publicó el 4 de diciembre de 2026 la confirmación de Raquel Acosta.`,
		},
		{
			q: `¿Cuántos días de clase hay en San Luis en ${anio}?`,
			a: 'La planificación garantiza 190 días de clase, el piso del Consejo Federal de Educación, y 60 días de receso de verano. En Inicial la adaptación va del 24 de febrero al 8 de marzo. Primario y Secundario se organizan en tres trimestres. Hay tres jornadas de trabajo institucional, una por trimestre.',
		},
		{
			q: `¿Qué feriados nacionales hay en ${anio}?`,
			a: `${listaFeriados(anio)}. Los fija la <a href="${LEY_FERIADOS}" rel="noopener noreferrer">Ley 27.399</a>. ${notaPuentes(anio) ?? ''}`,
		},
		{
			q: `¿Dónde se publicó el calendario escolar ${anio} de San Luis?`,
			a: `La fuente es el <a href="${fuente}" rel="noopener noreferrer">Decreto N.º 16807-ME-2026</a>, publicado por el Ministerio de Educación de San Luis. El <a href="${calendarioUnico}" rel="noopener noreferrer">Calendario Escolar Único 2027</a> está en la misma página. Como respaldo, la <a href="${agencia4}" rel="noopener noreferrer">Agencia de Noticias San Luis</a> lo confirmó el 4 de diciembre de 2026. El detalle del 3 de diciembre está en <a href="${agencia3}" rel="noopener noreferrer">la nota previa de la misma agencia</a>. <a href="https://lavozdecuyo.com/nota/2026/12/03/poggi-firmo-el-decreto-del-calendario-educativo-2027-y-las-clases-arrancaran-el-24-de-febrero" rel="noopener noreferrer">La Voz de Cuyo</a> confirmó ese día la firma y el inicio el 24 de febrero.`,
		},
	];
}

export function preguntasLaRioja(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const fuente = jurisdiccion.fuente ?? 'https://agencianoticiaslarioja.com.ar/el-ciclo-lectivo-2027-comenzara-en-la-rioja-el-2-de-marzo/';
	const nuevaRioja = 'https://nuevarioja.com.ar/sociedad/las-clases-comenzaran-el-2-de-marzo-en-la-provincia.htm';
	if (jurisdiccion.estado === 'oficial') {
		return [
			{
				q: `¿Cuándo empiezan las clases en La Rioja ${anio}?`,
				a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en Inicial, Primario, Secundario y modalidades especiales, según la Resolución Ministerial Nº 2942. El Nivel Superior empieza el ${fechaTarjeta('2027-03-15')}. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
			},
			{
				q: `¿Cuándo son las vacaciones de invierno ${anio} en La Rioja?`,
				a: `Del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, inclusive, según la Resolución Ministerial Nº 2942. El segundo cuatrimestre va del ${fechaTarjeta('2027-07-26')} al ${fechaTarjeta('2027-11-26')}. Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
			},
			{
				q: `¿Cuándo terminan las clases en La Rioja ${anio}?`,
				a: `El período escolar termina el ${fechaTarjeta(jurisdiccion.fin)}, según la Resolución Ministerial Nº 2942. El período institucional cierra el ${fechaTarjeta('2027-12-17')}. Como respaldo de prensa, Nueva Rioja del 15 de diciembre de 2026 ubicó la evaluación del ${fechaTarjeta('2027-11-29')} al ${fechaTarjeta(jurisdiccion.fin)} y el fortalecimiento de cierre del ${fechaTarjeta('2027-12-06')} al ${fechaTarjeta('2027-12-13')}.`,
			},
			{
				q: `¿Cuándo se presentan docentes y directivos en La Rioja en ${anio}?`,
				a: `El ${fechaTarjeta('2027-02-01')} se presentan equipos técnicos y supervisores; el ${fechaTarjeta('2027-02-10')}, los directivos; el ${fechaTarjeta('2027-02-15')}, los docentes. Esas fechas no son el inicio de clases. El fortalecimiento de trayectorias va del 22 al 26 de febrero, según la Resolución Ministerial Nº 2942.`,
			},
			{
				q: `¿Cuáles son los cuatrimestres del calendario ${anio} de La Rioja?`,
				a: `El segundo cuatrimestre va del ${fechaTarjeta('2027-07-26')} al ${fechaTarjeta('2027-11-26')}, según la Resolución Ministerial Nº 2942. El período institucional va del ${fechaTarjeta('2027-02-01')} al ${fechaTarjeta('2027-12-17')}. Como respaldo de prensa, Nueva Rioja del 15 de diciembre de 2026 ubicó el primer cuatrimestre del ${fechaTarjeta(jurisdiccion.inicio)} al ${fechaTarjeta('2027-07-02')}, la intensificación del 2 al 31 de marzo y las jornadas institucionales del 16 al 19 de febrero, del 5 al 9 de abril y el 7 de julio.`,
			},
			{
				q: `¿El calendario escolar ${anio} de La Rioja ya es oficial?`,
				a: `Sí. El Ministerio de Educación lo oficializó mediante la Resolución Ministerial Nº 2942. La Agencia de Noticias del Gobierno de La Rioja lo publicó el 21 de diciembre de 2026.`,
			},
			{
				q: `¿Qué feriados nacionales hay en ${anio}?`,
				a: `${listaFeriados(anio)}. Los fija la <a href="${LEY_FERIADOS}" rel="noopener noreferrer">Ley 27.399</a>. ${notaPuentes(anio) ?? ''}`,
			},
			{
				q: `¿Dónde se publicó el calendario escolar ${anio} de La Rioja?`,
				a: `La fuente oficial es la <a href="${fuente}" rel="noopener noreferrer">Agencia de Noticias del Gobierno de La Rioja</a>, del 21 de diciembre de 2026, que cita la Resolución Ministerial Nº 2942. Como respaldo, <a href="${nuevaRioja}" rel="noopener noreferrer">Nueva Rioja</a> había difundido las mismas fechas de inicio, invierno y fin el 15 de diciembre de 2026.`,
			},
		];
	}
	const riojaVirtual = 'https://riojavirtual.com.ar/en-2027-las-clases-en-la-rioja-inician-el-dia-3-de-marzo/';
	return [
		{
			q: `¿Cuándo empiezan las clases en La Rioja ${anio}?`,
			a: `El inicio anunciado es el ${fechaTarjeta(jurisdiccion.inicio)}. Lo difundió la prensa el 15 de diciembre de 2026. No hay resolución del Ministerio de Educación de La Rioja, así que no es la fecha oficial y queda a confirmar. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en La Rioja?`,
			a: `Están previstas del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, inclusive. Lo difundió la prensa el 15 de diciembre de 2026 y todavía no hay resolución. El segundo cuatrimestre arranca el ${fechaTarjeta('2027-07-26')}. Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en La Rioja ${anio}?`,
			a: `El fin anunciado es el ${fechaTarjeta(jurisdiccion.fin)}. La evaluación va del ${fechaTarjeta('2027-11-29')} al ${fechaTarjeta(jurisdiccion.fin)} y el fortalecimiento de cierre, del ${fechaTarjeta('2027-12-06')} al ${fechaTarjeta('2027-12-13')}. Lo difundió la prensa y no es una fecha oficial.`,
		},
		{
			q: `¿Cuándo se presentan docentes y directivos en La Rioja en ${anio}?`,
			a: `El ${fechaTarjeta('2027-02-01')} se presentan equipos técnicos y supervisores; el ${fechaTarjeta('2027-02-10')}, los directivos; el ${fechaTarjeta('2027-02-15')}, los docentes. Esas fechas no son el inicio de clases. El fortalecimiento de trayectorias previo va del 22 al 26 de febrero. Lo difundió la prensa y no hay resolución.`,
		},
		{
			q: `¿Cuáles son los cuatrimestres del calendario ${anio} de La Rioja?`,
			a: `El primer cuatrimestre va del ${fechaTarjeta(jurisdiccion.inicio)} al ${fechaTarjeta('2027-07-02')}. El segundo va del ${fechaTarjeta('2027-07-26')} al ${fechaTarjeta('2027-11-26')}. El ciclo institucional va del ${fechaTarjeta('2027-02-01')} al ${fechaTarjeta('2027-12-21')}, con actos de cierre del 14 al 17 de diciembre. La intensificación de la enseñanza va del 2 al 31 de marzo. Las jornadas institucionales anunciadas son del 16 al 19 de febrero, del 5 al 9 de abril, el 7 de julio y el 20 de diciembre. Lo difundió la prensa y está pendiente de confirmación oficial.`,
		},
		{
			q: `¿El calendario escolar ${anio} de La Rioja ya es oficial?`,
			a: 'No. Las fechas las difundió la prensa el 15 de diciembre de 2026. No hay resolución publicada por el Ministerio de Educación de La Rioja. Por eso el calendario figura como anunciado y a confirmar.',
		},
		{
			q: `¿Qué feriados nacionales hay en ${anio}?`,
			a: `${listaFeriados(anio)}. Los fija la <a href="${LEY_FERIADOS}" rel="noopener noreferrer">Ley 27.399</a>. ${notaPuentes(anio) ?? ''}`,
		},
		{
			q: `¿Dónde se publicó el anuncio del calendario escolar ${anio} de La Rioja?`,
			a: `La nota está en <a href="${nuevaRioja}" rel="noopener noreferrer">Nueva Rioja</a>, del 15 de diciembre de 2026. También lo publica <a href="${riojaVirtual}" rel="noopener noreferrer">Rioja Virtual</a>. La URL de Rioja Virtual dice «3 de marzo», pero el título y el texto dicen 2 de marzo. No hay una fuente del Ministerio.`,
		},
	];
}

export function preguntasSanJuan(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	if (jurisdiccion.estado === 'oficial') return preguntasSanJuanOficial(jurisdiccion, anio);
	const fuente = jurisdiccion.fuente ?? 'https://codigodocente.com.ar/2026/12/10/calendario-escolar-2027-san-juan-inicio-clases-receso-invernal/';
	const secundario = fechaTarjeta(jurisdiccion.inicioSecundario ?? '2027-03-03');
	return [
		{
			q: `¿Cuándo empiezan las clases en San Juan ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)} en Inicial, Primaria y Educación Especial. En Secundaria orientada, artística y técnica el inicio es el ${secundario}. Las fechas salen de la Resolución N.º 23745-ME-2026, difundida por Código Docente el 10 de diciembre de 2026. El Ministerio todavía no la publicó, así que no es la fecha oficial. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en San Juan?`,
			a: `Están previstas del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, inclusive (art. 3). Lo difundió la prensa citando la Resolución N.º 23745-ME-2026 y el Ministerio todavía no la publicó. Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en San Juan ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.fin)} en Primaria, Secundaria y modalidades (art. 4). En Inicial y Educación Especial el ciclo termina el ${fechaTarjeta('2027-12-10')}. La resolución figura como anunciada hasta que el Ministerio la publique.`,
		},
		{
			q: `¿Cuándo vuelven los docentes en San Juan en ${anio}?`,
			a: `El ${fechaTarjeta('2027-02-16')} se presentan los docentes, según la Resolución N.º 23745-ME-2026 difundida por Código Docente. Esa fecha está en las notas del anuncio y no es el inicio de clases. El Ministerio todavía no publicó la resolución.`,
		},
		{
			q: `¿Cuándo empiezan los otros niveles en San Juan en ${anio}?`,
			a: `Educación No Formal privada empieza el ${fechaTarjeta('2027-03-08')}. El Nivel Superior empieza el ${fechaTarjeta('2027-03-22')} (2.º a 4.º año) y el ${fechaTarjeta('2027-03-29')} (1.º año). Esas fechas salen de la misma resolución difundida por la prensa y no son el inicio del nivel común.`,
		},
		{
			q: `¿El calendario escolar ${anio} de San Juan ya es oficial?`,
			a: 'No. Código Docente difundió el 10 de diciembre de 2026 las fechas de la Resolución N.º 23745-ME-2026, fechada el 30 de noviembre de 2026. Todavía no está publicada en educacion.sanjuan.gob.ar ni en el Boletín Oficial, por eso figura como anunciada. Coincide con el precalendario que anunció la ministra Silvia Fuentes el 19 de noviembre de 2026.',
		},
		{
			q: `¿Qué feriados nacionales hay en ${anio}?`,
			a: `${listaFeriados(anio)}. Los fija la <a href="${LEY_FERIADOS}" rel="noopener noreferrer">Ley 27.399</a>. ${notaPuentes(anio) ?? ''}`,
		},
		{
			q: `¿Dónde se publicó el anuncio del calendario escolar ${anio} de San Juan?`,
			a: `La nota está en <a href="${fuente}" rel="noopener noreferrer">Código Docente</a>, del 10 de diciembre de 2026. Cita la Resolución N.º 23745-ME-2026. No hay publicación en educacion.sanjuan.gob.ar ni en sisanjuan.gob.ar.`,
		},
	];
}

export function preguntasLaPampa(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	if (jurisdiccion.estado === 'oficial') return preguntasLaPampaOficial(jurisdiccion, anio);
	const fuente = jurisdiccion.fuente ?? 'https://www.laarena.com.ar/la-pampa/educacion-anuncio-que-las-clases-comenzaran-el-1-de-marzo-202612912480';
	const pampero = 'https://diariopampero.com/calendario-escolar-2027-fechas-clave-de-la-pampa/';
	const infopico = 'https://www.infopico.com/2026/12/09/clases-2027-en-la-pampa-el-ciclo-lectivo-arranca-el-lunes-1-de-marzo-en-todos-los-niveles/';
	return [
		{
			q: `¿Cuándo empiezan las clases en La Pampa ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en todos los niveles. Lo anunció el Ministerio de Educación de La Pampa el 9 de diciembre de 2026. La subsecretaria de Educación Sandra Galvez lo confirmó ese día en InfoPico Radio. Todavía no hay resolución ni el documento completo, así que no es la fecha oficial. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en La Pampa?`,
			a: `Están previstas del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, inclusive. Lo anunció el Ministerio de Educación el 9 de diciembre de 2026 y todavía no hay resolución. Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en La Pampa ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.fin)}, según el comunicado del Ministerio de Educación del 9 de diciembre de 2026. El documento completo del calendario todavía no se publicó.`,
		},
		{
			q: `¿Cuándo vuelven los docentes en La Pampa en ${anio}?`,
			a: 'No se informó. El comunicado del 9 de diciembre de 2026 no publicó la fecha de vuelta de los docentes. En inicial y primario hay 2 o 3 días de ambientación previos, que define cada escuela.',
		},
		{
			q: `¿Cuántos días de clase hay en La Pampa en ${anio}?`,
			a: 'El comunicado anuncia 193 días de clase efectivos. Las horas reloj previstas son 598 en Inicial, 788 en Primario y 984 en Secundario. La planificación está encuadrada en la Resolución CFE N.º 529/26. Todavía no hay documento oficial del calendario.',
		},
		{
			q: `¿El calendario escolar ${anio} de La Pampa ya es oficial?`,
			a: 'No. El Ministerio de Educación lo anunció el 9 de diciembre de 2026. El documento completo se publicará en los próximos días en educacion.lapampa.edu.ar y todavía no hay resolución.',
		},
		{
			q: `¿Qué feriados nacionales hay en ${anio}?`,
			a: `${listaFeriados(anio)}. Los fija la <a href="${LEY_FERIADOS}" rel="noopener noreferrer">Ley 27.399</a>. ${notaPuentes(anio) ?? ''}`,
		},
		{
			q: `¿Dónde se publicó el anuncio del calendario escolar ${anio} de La Pampa?`,
			a: `La nota del comunicado está en <a href="${fuente}" rel="noopener noreferrer">La Arena</a>, del 9 de diciembre de 2026. También lo publican <a href="${pampero}" rel="noopener noreferrer">Diario Pampero</a> e <a href="${infopico}" rel="noopener noreferrer">InfoPico</a>. El documento oficial del calendario todavía no está en educacion.lapampa.edu.ar.`,
		},
	];
}

export function preguntasJujuy(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	if (jurisdiccion.estado === 'oficial') return preguntasJujuyOficial(jurisdiccion, anio);
	const fuente = jurisdiccion.fuente ?? 'https://www.somosjujuy.com.ar/educacion/las-clases-jujuy-comenzaran-1-marzo-2027-n128221';
	const monterizo = 'https://www.elmonterizo.com/jujuy-ya-tiene-calendario-escolar-2027-el-dia-que-vuelven-los-docentes-y-cuando-arrancan-las-clases';
	return [
		{
			q: `¿Cuándo empiezan las clases en Jujuy ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en el período común. Lo anunció la ministra de Educación Daniela Teseira el 5 de diciembre de 2026, en una entrevista con Canal 7. Todavía no hay resolución, así que no es la fecha oficial. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Jujuy?`,
			a: `Están previstas del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, la misma ventana que CABA y más tarde que el receso de la mayoría de las provincias. Lo anunció la ministra Daniela Teseira y todavía no hay resolución. Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Jujuy ${anio}?`,
			a: `El período común termina el ${fechaTarjeta(jurisdiccion.fin)}. Somos Jujuy fecha ese cierre como el 17 de diciembre de 2027. Todavía no hay resolución.`,
		},
		{
			q: `¿Cuándo vuelven los docentes en Jujuy en ${anio}?`,
			a: `El ${fechaTarjeta('2027-02-15')} vuelven los docentes a las escuelas, según el anuncio de la ministra Daniela Teseira. Esa fecha es el regreso anunciado de los docentes, no el inicio de clases. Todavía no hay resolución.`,
		},
		{
			q: `¿Qué es el período especial del calendario ${anio} de Jujuy?`,
			a: 'En la misma entrevista, la ministra dijo que el período especial empieza el 24 de agosto, el receso va del 27 de diciembre al 7 de enero y el ciclo termina el 16 de junio. La nota no precisa el año de esas tres fechas. No forman parte de las fechas del período común y todavía no hay resolución.',
		},
		{
			q: `¿El calendario escolar ${anio} de Jujuy ya es oficial?`,
			a: 'No. La ministra Daniela Teseira lo anunció el 5 de diciembre de 2026 en Canal 7. No hay resolución del Ministerio de Educación de Jujuy ni una publicación en el Boletín Oficial. En educacion.jujuy.gob.ar sigue el calendario 2026.',
		},
		{
			q: `¿Qué feriados nacionales hay en ${anio}?`,
			a: `${listaFeriados(anio)}. Los fija la <a href="${LEY_FERIADOS}" rel="noopener noreferrer">Ley 27.399</a>. ${notaPuentes(anio) ?? ''}`,
		},
		{
			q: `¿Dónde se publicó el anuncio del calendario escolar ${anio} de Jujuy?`,
			a: `La nota más completa está en <a href="${fuente}" rel="noopener noreferrer">Somos Jujuy</a>, del 5 de diciembre de 2026 a las 17:16. <a href="${monterizo}" rel="noopener noreferrer">El Monterizo</a> reproduce las mismas fechas. No hay una fuente oficial del gobierno.`,
		},
	];
}

export function preguntasTucuman(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	if (jurisdiccion.estado === 'oficial') return preguntasTucumanOficial(jurisdiccion, anio);
	const fuente = jurisdiccion.fuente
		? `El anuncio está en <a href="${jurisdiccion.fuente}" rel="noopener noreferrer">La Papa</a>. El calendario oficial lo publica el Ministerio de Educación de Tucumán y todavía no hay resolución del ciclo ${anio}.`
		: 'El Ministerio de Educación de Tucumán publica el calendario oficial. Todavía no hay resolución.';
	return [
		{
			q: `¿Cuándo empiezan las clases ${anio} en Tucumán?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}. Lo anunció la ministra de Educación Susana Montaldo el 3 de noviembre de 2026. Todavía no hay resolución, así que no es la fecha oficial del calendario. El resto del país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Tucumán?`,
			a: `No se anunciaron. El Ministerio de Educación de Tucumán no informó el receso de invierno ${anio} y esta página no muestra una fecha estimada. Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases ${anio} en Tucumán?`,
			a: `El fin del ciclo lectivo ${anio} en Tucumán está a definir. El 18 de diciembre es el cierre del ciclo lectivo 2026, no el fin de 2027.`,
		},
		{
			q: `¿El calendario escolar ${anio} de Tucumán ya es oficial?`,
			a: 'No. La ministra Susana Montaldo anunció el inicio el 3 de noviembre de 2026. No hay resolución ni calendario oficial del Ministerio de Educación de Tucumán. En educaciontuc.gov.ar sigue publicado el calendario 2026.',
		},
		{
			q: `¿Qué feriados nacionales hay en ${anio}?`,
			a: `${listaFeriados(anio)}. Los fija la <a href="${LEY_FERIADOS}" rel="noopener noreferrer">Ley 27.399</a>. ${notaPuentes(anio) ?? ''}`,
		},
		{ q: `¿Dónde se publicó el anuncio del ciclo lectivo ${anio} de Tucumán?`, a: fuente },
	];
}

export function preguntasSantaFe(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const fuente = jurisdiccion.fuente ?? 'https://www.santafe.gov.ar/noticias/noticia/288168/';
	return [
		{
			q: `¿Cuándo empiezan las clases en Santa Fe ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, en Inicial, Primario, Especial y el 1.º año de Secundario. De 2.º al último año de Secundario empiezan el ${fechaTarjeta('2027-03-08')}. Lo anunció el Gobierno de Santa Fe el 11 de diciembre de 2026. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Santa Fe?`,
			a: `Del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. Lo anunció el Ministerio de Educación, con el ministro José Goity, el 11 de diciembre de 2026. Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Santa Fe ${anio}?`,
			a: `Inicial, Primario, Especial y EEMPA terminan el ${fechaTarjeta(jurisdiccion.fin)}. El Secundario termina el ${fechaTarjeta('2027-12-10')}. El Nivel Superior también termina el ${fechaTarjeta(jurisdiccion.fin)}. Son 190 días de clase.`,
		},
		{
			q: `¿Cuándo empieza el nivel superior en Santa Fe ${anio}?`,
			a: `El Nivel Superior va del ${fechaTarjeta('2027-03-22')} al ${fechaTarjeta(jurisdiccion.fin)}. EEMPA va del ${fechaTarjeta(jurisdiccion.inicio)} al ${fechaTarjeta(jurisdiccion.fin)}. Esas fechas no cambian el inicio de Inicial, Primario y Especial, que es el ${fechaTarjeta(jurisdiccion.inicio)}.`,
		},
		{
			q: `¿Cuándo vuelven los docentes en Santa Fe ${anio}?`,
			a: 'No se publicó. El anuncio del Gobierno de Santa Fe del 11 de diciembre de 2026 no informa la fecha de regreso de los docentes.',
		},
		{
			q: `¿El calendario escolar ${anio} de Santa Fe ya es oficial?`,
			a: `Sí. El Gobierno de Santa Fe (Ministerio de Educación, ministro José Goity) lo anunció el 11 de diciembre de 2026, con 190 días de clase. No se publicó número de resolución. La nota está en <a href="${fuente}" rel="noopener noreferrer">santafe.gov.ar</a>. La provincia vecina está en el <a href="/calendario-escolar-${anio}/cordoba/">calendario escolar ${anio} de Córdoba</a>.`,
		},
	];
}

const FUENTE_CFE = 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf';
const NORMA_CFE = 'Lo publica el anexo «CALENDARIO ESCOLAR AÑO 2027» de la Resolución CFE N.º 529/26, IF-2026-121053388-APN-SGCFE#MCH, firmado el 17 de diciembre de 2026 por José Manuel Thomas, secretario general del CFE.';

function preguntasCfeOficial(
	jurisdiccion: Jurisdiccion,
	anio: number,
	nombre: string,
	vecina: { slug: string; nombre: string },
	extraInicio = '',
): { q: string; a: string }[] {
	const fuente = jurisdiccion.fuente ?? FUENTE_CFE;
	return [
		{
			q: `¿Cuándo empiezan las clases en ${nombre} ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}.${extraInicio} ${NORMA_CFE} El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en ${nombre}?`,
			a: `Del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}. ${NORMA_CFE} Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en ${nombre} ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.fin)}. ${NORMA_CFE}`,
		},
		{
			q: `¿Cuándo vuelven los docentes en ${nombre} ${anio}?`,
			a: `El anexo del CFE no trae fecha de presentación de docentes para ${nombre}.`,
		},
		{
			q: `¿El calendario escolar ${anio} de ${nombre} ya es oficial?`,
			a: `Sí. ${NORMA_CFE} El artículo 8 dispone que la Secretaría General publique el calendario escolar ${anio} aprobado e informado por cada jurisdicción. La fuente es el <a href="${fuente}" rel="noopener noreferrer">PDF de la Resolución CFE N.º 529/26</a>. La provincia vecina está en el <a href="/calendario-escolar-${anio}/${vecina.slug}/">calendario escolar ${anio} de ${vecina.nombre}</a>.`,
		},
	];
}

function preguntasJujuyOficial(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const preguntas = preguntasCfeOficial(jurisdiccion, anio, 'Jujuy', { slug: 'salta', nombre: 'Salta' });
	preguntas[3] = {
		q: `¿Cuándo vuelven los docentes en Jujuy en ${anio}?`,
		a: `El ${fechaTarjeta('2027-02-15')} vuelven los docentes a las escuelas, según el anuncio de la ministra Daniela Teseira del 5 de diciembre de 2026. Esa fecha no es el inicio de clases. El anexo del CFE confirma el inicio, el receso y el fin, y no fecha la vuelta de los docentes. Respaldo: <a href="https://www.somosjujuy.com.ar/educacion/las-clases-jujuy-comenzaran-1-marzo-2027-n128221" rel="noopener noreferrer">Somos Jujuy</a>.`,
	};
	return preguntas;
}

function preguntasLaPampaOficial(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	return preguntasCfeOficial(jurisdiccion, anio, 'La Pampa', { slug: 'buenos-aires', nombre: 'Buenos Aires' }, ' En todos los niveles.');
}

function preguntasSanJuanOficial(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const secundario = fechaTarjeta(jurisdiccion.inicioSecundario ?? '2027-03-03');
	const preguntas = preguntasCfeOficial(
		jurisdiccion,
		anio,
		'San Juan',
		{ slug: 'mendoza', nombre: 'Mendoza' },
		` En Inicial, Primaria y Especial. En Secundaria el inicio es el ${secundario}.`,
	);
	preguntas[3] = {
		q: `¿Cuándo vuelven los docentes en San Juan en ${anio}?`,
		a: `El ${fechaTarjeta('2027-02-16')} se presentan los docentes, según la Resolución N.º 23745-ME-2026 difundida por Código Docente. Esa fecha no es el inicio de clases. El anexo del CFE confirma el inicio, el receso y el fin. Respaldo: <a href="https://codigodocente.com.ar/2026/12/10/calendario-escolar-2027-san-juan-inicio-clases-receso-invernal/" rel="noopener noreferrer">Código Docente</a>.`,
	};
	return preguntas;
}

function preguntasTucumanOficial(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	return preguntasCfeOficial(
		jurisdiccion,
		anio,
		'Tucumán',
		{ slug: 'santiago-del-estero', nombre: 'Santiago del Estero' },
		' La ministra Susana Montaldo había anunciado ese inicio el 3 de noviembre de 2026.',
	);
}

export function preguntasNeuquen(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	return preguntasCfeOficial(jurisdiccion, anio, 'Neuquén', { slug: 'rio-negro', nombre: 'Río Negro' });
}

export function preguntasTierraDelFuego(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	return preguntasCfeOficial(
		jurisdiccion,
		anio,
		'Tierra del Fuego',
		{ slug: 'santa-cruz', nombre: 'Santa Cruz' },
		' El anexo marca el receso del 12 al 30 de julio.',
	);
}

export function preguntasSantiagoDelEstero(jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const fuente = jurisdiccion.fuente ?? FUENTE_CFE;
	return [
		{
			q: `¿Cuándo empiezan las clases en Santiago del Estero ${anio}?`,
			a: `El ${fechaTarjeta(jurisdiccion.inicio)}, según el anexo del CFE del 17 de diciembre de 2026. El calendario de todo el país está en el <a href="/calendario-escolar-${anio}/">calendario escolar ${anio}</a>.`,
		},
		{
			q: `¿Cuándo son las vacaciones de invierno ${anio} en Santiago del Estero?`,
			a: `Están previstas del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, según el anexo del CFE. Las fechas de las demás provincias están en <a href="/vacaciones-de-invierno-${anio}/">vacaciones de invierno ${anio}</a>.`,
		},
		{
			q: `¿Cuándo terminan las clases en Santiago del Estero ${anio}?`,
			a: 'El fin queda a confirmar. En el anexo la finalización está impresa como «17/12/2007», igual que Santa Fe, cuyo fin oficial es 17/12/2027. No se carga el fin hasta que haya una fuente que lo diga con el año 2027.',
		},
		{
			q: `¿El calendario escolar ${anio} de Santiago del Estero ya es oficial?`,
			a: `Todavía no: el inicio y el receso salen del anexo del CFE, y el fin queda a confirmar por el error de año. La fuente es el <a href="${fuente}" rel="noopener noreferrer">PDF de la Resolución CFE N.º 529/26</a>.`,
		},
	];
}

/** Bloque breve citable: fuente y fechas, para buscadores con IA. */
export function bloqueCitableCalendario(provincia: Provincia, jurisdiccion: Jurisdiccion, anio: number): string | null {
	const nombre = nombreCalendario(provincia);
	const fuente = jurisdiccion.fuente;
	if (!fuente || fuente !== 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf' || !jurisdiccion.inicio) return null;
	if (jurisdiccion.estado === 'oficial' && jurisdiccion.fin && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Calendario escolar ${anio} de ${nombre}: inicio el ${fechaTarjeta(jurisdiccion.inicio)}, vacaciones de invierno del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)} y fin el ${fechaTarjeta(jurisdiccion.fin)}. Fuente: anexo del CFE del 17 de diciembre de 2026, Resolución CFE N.º 529/26 (${fuente}).`;
	}
	if (jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const fin = jurisdiccion.fin ? `fin el ${fechaTarjeta(jurisdiccion.fin)}` : 'fin a confirmar';
		return `Calendario escolar ${anio} de ${nombre}: inicio el ${fechaTarjeta(jurisdiccion.inicio)}, vacaciones de invierno del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)} y ${fin}. Fuente: anexo del CFE del 17 de diciembre de 2026, Resolución CFE N.º 529/26 (${fuente}).`;
	}
	return null;
}

export function bloqueCitableLaRioja(jurisdiccion: Jurisdiccion, anio: number): string | null {
	if (jurisdiccion.estado !== 'oficial' || !jurisdiccion.inicio || !jurisdiccion.fin || !jurisdiccion.invierno.desde || !jurisdiccion.invierno.hasta || !jurisdiccion.fuente) return null;
	return `Calendario escolar ${anio} de La Rioja: inicio el ${fechaTarjeta(jurisdiccion.inicio)}, vacaciones de invierno del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)} y fin el ${fechaTarjeta(jurisdiccion.fin)}. Fuente: Resolución Ministerial Nº 2942, publicada por la Agencia de Noticias del Gobierno de La Rioja el 21 de diciembre de 2026 (${jurisdiccion.fuente}).`;
}

function preguntasGenericas(provincia: Provincia, jurisdiccion: Jurisdiccion, anio: number): { q: string; a: string }[] {
	const lugar = lugarCalendario(provincia);
	const nombre = nombreCalendario(provincia);
	const ministerio = ministerioDe(provincia);
	const sujeto = sujetoOrganismo(provincia);
	const segun = organismoCorto(provincia);
	const pendiente = `${sujeto} todavía no lo publicó. No hay una fecha oficial ni una estimada.`;
	const inicio = jurisdiccion.estado === 'oficial' && jurisdiccion.inicio ? `Las clases ${anio} en ${lugar} empiezan el ${fechaTarjeta(jurisdiccion.inicio)}, según ${segun}.` : pendiente;
	const invierno =
		jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta
			? `Las vacaciones de invierno ${anio} en ${lugar} son del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, según ${segun}.`
			: pendiente;
	const fin = jurisdiccion.estado === 'oficial' && jurisdiccion.fin ? `Las clases ${anio} en ${lugar} terminan el ${fechaTarjeta(jurisdiccion.fin)}, según ${segun}.` : pendiente;
	const fuente = jurisdiccion.fuente
		? `La fuente oficial es el <a href="${jurisdiccion.fuente}" rel="noopener noreferrer">${ministerio}</a>.`
		: `${sujeto} lo publica. Todavía no hay una resolución cargada en esta página.`;
	return [
		{ q: `¿Cuándo empiezan las clases en ${nombre} en ${anio}?`, a: inicio },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en ${nombre}?`, a: invierno },
		{ q: `¿Cuándo terminan las clases ${anio} en ${nombre}?`, a: fin },
		{
			q: `¿Qué feriados nacionales hay en ${anio}?`,
			a: `${listaFeriados(anio)}. Los fija la <a href="${LEY_FERIADOS}" rel="noopener noreferrer">Ley 27.399</a>. ${notaPuentes(anio) ?? ''}`,
		},
		{ q: `¿Dónde se publica el calendario escolar oficial de ${nombre}?`, a: fuente },
		{
			q: `¿Puedo imprimir el calendario escolar ${anio}?`,
			a: `Sí. El botón Imprimir en A4 arma una hoja horizontal con el calendario escolar ${anio} de ${lugar}, las tres fechas clave y los doce meses.`,
		},
	];
}

function enumerar(nombres: string[]): string {
	if (nombres.length <= 1) return nombres[0] ?? '';
	return `${nombres.slice(0, -1).join(', ')} y ${nombres.at(-1)}`;
}

function jurisdiccionesOficiales(calendario: CalendarioEscolar) {
	return provincias.filter((provincia) => calendario.jurisdicciones[provincia.slug]?.estado === 'oficial');
}

function provinciasAnunciadas(calendario: CalendarioEscolar): Provincia[] {
	return provincias.filter((provincia) => fechasAnunciadas(calendario.jurisdicciones[provincia.slug]));
}

function clausulaAnuncio(calendario: CalendarioEscolar, anunciadas: Provincia[], oficiales: Provincia[]): string {
	if (anunciadas.length === 0) return '';
	const iniciosOficiales = oficiales.map((provincia) => calendario.jurisdicciones[provincia.slug]?.inicio).filter((inicio): inicio is string => Boolean(inicio));
	const inicioReferencia = iniciosOficiales[0];
	const mismo =
		inicioReferencia != null &&
		iniciosOficiales.every((inicio) => inicio === inicioReferencia) &&
		anunciadas.every((provincia) => calendario.jurisdicciones[provincia.slug]?.inicio === inicioReferencia);
	const nombres = anunciadas.map((provincia) => nombreCalendario(provincia));
	const lista = nombres.length === 1 ? nombres[0]! : `${nombres.slice(0, -1).join(', ')} y ${nombres.at(-1)}`;
	if (mismo) return `${lista} ${anunciadas.length === 1 ? 'anunció' : 'anunciaron'} el mismo inicio, sin resolución.`;
	return `${lista} ${anunciadas.length === 1 ? 'anunció fechas' : 'anunciaron fechas'}, sin resolución.`;
}

function cierrePendientes(calendario: CalendarioEscolar, anunciadas: Provincia[], oficiales: Provincia[], pendientes: number): string {
	const aviso = clausulaAnuncio(calendario, anunciadas, oficiales);
	if (aviso) {
		if (pendientes === 0) return `${aviso} Elegí tu provincia para ver el detalle.`;
		return `${aviso} ${pendientes} jurisdicciones figuran como a confirmar, sin fechas estimadas. Elegí tu provincia para ver el detalle.`;
	}
	if (pendientes === 0) return 'Elegí tu provincia para ver el detalle.';
	return `${pendientes} jurisdicciones todavía no publicaron el calendario y figuran como a confirmar, sin fechas estimadas. Elegí tu provincia para ver el detalle.`;
}

/** Respuesta directa bajo el H1. 40 a 60 palabras cuando ninguna jurisdicción publicó fechas. */
export function introCalendarioNacional(calendario: CalendarioEscolar): string {
	const anio = calendario.anio;
	const oficiales = jurisdiccionesOficiales(calendario).filter((provincia) => calendario.jurisdicciones[provincia.slug]?.inicio);
	const anunciadas = provinciasAnunciadas(calendario);
	const pendientes = provincias.length - oficiales.length - anunciadas.length;
	if (oficiales.length === 0) {
		if (anunciadas.length === 0) {
			return `¿Cuándo empiezan las clases en ${anio}? Todavía no hay una fecha oficial: ninguna de las 24 jurisdicciones publicó su calendario. Cada provincia y la Ciudad de Buenos Aires fijan su propio inicio, y esta página no adelanta fechas estimadas. El inicio, las vacaciones de invierno y el fin del ciclo se cargan cuando sale la resolución de cada ministerio.`;
		}
		return `¿Cuándo empiezan las clases en ${anio}? Todavía no hay calendario oficial. ${cierrePendientes(calendario, anunciadas, oficiales, pendientes)}`;
	}
	const inicios = oficiales.map((provincia) => calendario.jurisdicciones[provincia.slug]!.inicio!).sort();
	const desde = fechaTarjeta(inicios[0] ?? null);
	const hasta = fechaTarjeta(inicios[inicios.length - 1] ?? null);
	if (pendientes === 0 && anunciadas.length === 0) {
		return `¿Cuándo empiezan las clases en ${anio}? El inicio oficial va del ${desde} al ${hasta}, según la provincia. Las 24 jurisdicciones ya publicaron su calendario. En la tabla están el inicio, las vacaciones de invierno y el fin del ciclo de cada una.`;
	}
	const cierre = cierrePendientes(calendario, anunciadas, oficiales, pendientes);
	if (oficiales.length === 1) {
		const unica = oficiales[0]!;
		const lugar = unica.slug === 'caba' ? 'la Ciudad de Buenos Aires' : lugarCalendario(unica);
		return `¿Cuándo empiezan las clases en ${anio}? En ${lugar} el inicio oficial es el ${desde}. ${cierre}`;
	}
	if (desde === hasta) {
		const lugares = oficiales.map((provincia) => (provincia.slug === 'caba' ? 'la Ciudad de Buenos Aires' : lugarCalendario(provincia)));
		const donde =
			lugares.length <= 1
				? (lugares[0] ?? '')
				: lugares.length === 2
					? `${lugares[0]} y en ${lugares[1]}`
					: `${lugares.slice(0, -1).join(', en ')} y en ${lugares.at(-1)}`;
		return `¿Cuándo empiezan las clases en ${anio}? En ${donde} el inicio oficial es el ${desde}. ${cierre}`;
	}
	const porInicio = new Map<string, string[]>();
	for (const provincia of oficiales) {
		const inicio = calendario.jurisdicciones[provincia.slug]!.inicio!;
		const lista = porInicio.get(inicio) ?? [];
		lista.push(nombreCalendario(provincia));
		porInicio.set(inicio, lista);
	}
	const partes = [...porInicio.entries()]
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([inicio, nombres]) => `${enumerar(nombres)}, el ${fechaTarjeta(inicio)}`);
	const nombrado = `¿Cuándo empiezan las clases en ${anio}? ${partes.join('. ')}. ${cierre}`;
	if (contarPalabras(nombrado) >= 40 && contarPalabras(nombrado) <= 60) return nombrado;
	return `¿Cuándo empiezan las clases en ${anio}? Donde ya hay calendario oficial, el inicio va del ${desde} al ${hasta}. ${cierre}`;
}

export function filasResumen(calendario: CalendarioEscolar) {
	return provincias
		.map((provincia) => {
			const jurisdiccion = calendario.jurisdicciones[provincia.slug];
			if (!jurisdiccion) throw new Error(`Falta el calendario de ${provincia.slug}`);
			const oficial = jurisdiccion.estado === 'oficial';
			const anunciado = fechasAnunciadas(jurisdiccion);
			return {
				provincia,
				href: `/calendario-escolar-${calendario.anio}/${provincia.slug}/`,
				inicio: fechaTarjeta(oficial || anunciado ? jurisdiccion.inicio : null),
				invierno: oficial || anunciado ? textoReceso(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta) : 'A confirmar',
				fin: jurisdiccion.fin ? fechaTarjeta(jurisdiccion.fin) : anunciado ? 'A definir' : 'A confirmar',
				estado: oficial ? 'Oficial' : anunciado ? 'Anunciado' : 'A confirmar',
			};
		})
		.sort((a, b) => nombreCalendario(a.provincia).localeCompare(nombreCalendario(b.provincia), 'es'));
}

export function preguntasNacional(calendario: CalendarioEscolar): { q: string; a: string }[] {
	const anio = calendario.anio;
	const oficiales = jurisdiccionesOficiales(calendario);
	const anunciadas = provinciasAnunciadas(calendario);
	const nombres = enumerar(oficiales.map((provincia) => nombreCalendario(provincia)));
	const fraseInicioAnunciado = anunciadas
		.filter((provincia) => calendario.jurisdicciones[provincia.slug]?.inicio)
		.map((provincia) => `${nombreCalendario(provincia)} anunció el inicio el ${fechaTarjeta(calendario.jurisdicciones[provincia.slug]!.inicio)}, sin resolución`)
		.join('. ');
	const frasePrevisto = anunciadas
		.map((provincia) => {
			const item = calendario.jurisdicciones[provincia.slug];
			if (!item?.invierno.desde) return '';
			if (item.invierno.hasta) return `En ${nombreCalendario(provincia)} el receso anunciado es del ${rangoTarjeta(item.invierno.desde, item.invierno.hasta)}, sin resolución`;
			return `En ${nombreCalendario(provincia)} el receso está previsto desde el ${fechaTarjeta(item.invierno.desde)}, sin fecha de fin`;
		})
		.filter(Boolean)
		.join('. ');
	const pendientes = provincias.length - oficiales.length - anunciadas.length;
	const cierreSinFecha = pendientes === 0 ? '' : ' El resto de las jurisdicciones sigue a confirmar, sin fechas estimadas.';
	const inicio =
		oficiales.length === 0
			? fraseInicioAnunciado
				? `${fraseInicioAnunciado}.${cierreSinFecha}`
				: `Ninguna provincia ni la Ciudad de Buenos Aires publicó todavía el inicio del ciclo lectivo ${anio}. No hay una fecha única ni fechas estimadas en esta página.`
			: `Ya hay inicio oficial en ${nombres}.${fraseInicioAnunciado ? ` ${fraseInicioAnunciado}.` : ''}${cierreSinFecha}`;
	const cierreInvierno = pendientes === 0 ? '' : ' En el resto de las provincias siguen a confirmar.';
	const invierno =
		oficiales.length === 0
			? frasePrevisto
				? `${frasePrevisto}.${pendientes === 0 ? '' : ' En el resto de las provincias el receso sigue a confirmar.'}`
				: `Las vacaciones de invierno ${anio} las define cada jurisdicción. Todavía no hay fechas oficiales cargadas.`
			: `Las vacaciones de invierno ${anio} ya están publicadas en ${nombres}.${frasePrevisto ? ` ${frasePrevisto}.` : ''}${cierreInvierno}`;
	const dias =
		oficiales.length === provincias.length
			? 'El Consejo Federal de Educación suele pautar 190 días de clase. La cantidad exacta la define cada ministerio provincial en su resolución.'
			: `El Consejo Federal de Educación suele pautar 190 días de clase, pero el número de ${anio} lo fija cada provincia al publicar su calendario. Todavía no está cargado para todas las jurisdicciones.`;
	const nombresAnunciadas = enumerar(anunciadas.map((provincia) => nombreCalendario(provincia)));
	const publicacion =
		oficiales.length === 0
			? `Cada ministerio de educación lo publica por su cuenta, en general entre noviembre y febrero. El calendario oficial ${anio} todavía no está publicado.`
			: pendientes === 0
				? anunciadas.length === 0
					? `Cada ministerio lo publica por su cuenta, en general entre noviembre y febrero. Ya hay calendario oficial en ${nombres}.`
					: `Cada ministerio lo publica por su cuenta, en general entre noviembre y febrero. Ya hay calendario oficial en ${nombres}. ${nombresAnunciadas} ${anunciadas.length === 1 ? 'anunció fechas y todavía no publicó una resolución' : 'anunciaron fechas y todavía no publicaron una resolución'}.`
				: `Cada ministerio lo publica por su cuenta, en general entre noviembre y febrero. Ya hay calendario oficial en ${nombres}. El resto sigue a confirmar.`;
	const publicadas = oficiales.filter((provincia) => {
		const item = calendario.jurisdicciones[provincia.slug];
		return Boolean(item?.inicio && item.fin);
	});
	const frases = publicadas.map((provincia) => {
		const item = calendario.jurisdicciones[provincia.slug]!;
		const nombre = provincia.slug === 'caba' ? 'la Ciudad de Buenos Aires' : nombreCalendario(provincia);
		const desde = partesIso(item.inicio!);
		const hasta = partesIso(item.fin!);
		return `${nombre} (clases del ${fechaDiaMes(desde.dia, desde.mes)} al ${fechaDiaMes(hasta.dia, hasta.mes)})`;
	});
	const lista = frases.length <= 1 ? (frases[0] ?? '') : `${frases.slice(0, -1).join(', ')} y ${frases.at(-1)}`;
	const quienesBase =
		frases.length === 0
			? `Todavía ninguna provincia publicó el calendario escolar ${anio}.`
			: `Por ahora, ${lista}.`;
	const nombresAnuncio = anunciadas.map((provincia) => nombreCalendario(provincia));
	const listaAnuncio = nombresAnuncio.length <= 1 ? (nombresAnuncio[0] ?? '') : `${nombresAnuncio.slice(0, -1).join(', ')} y ${nombresAnuncio.at(-1)}`;
	const quienes =
		anunciadas.length === 0
			? quienesBase
			: `${quienesBase} ${listaAnuncio} ${anunciadas.length === 1 ? 'anunció fechas del ciclo y todavía no publicó una resolución.' : 'anunciaron fechas del ciclo y todavía no publicaron una resolución.'}`;
	return [
		{ q: `¿Cuándo empieza el ciclo lectivo ${anio}?`, a: inicio },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio}?`, a: invierno },
		{ q: `¿Cuántos días de clase hay en ${anio}?`, a: dias },
		{ q: '¿Cuándo se publica el calendario oficial?', a: publicacion },
		{ q: `¿Qué provincias ya publicaron el calendario escolar ${anio}?`, a: quienes },
	];
}

export function textoPlano(html: string): string {
	return html.replace(/<[^>]+>/g, '');
}

export function h1Provincia(provincia: Provincia, anio: number): string {
	return h1CalendarioProvincia(provincia, anio);
}

export function provinciasVecinas(slug: string): Provincia[] {
	return vecinasDe(slug)
		.map((vecina) => provincias.find((provincia) => provincia.slug === vecina))
		.filter((provincia): provincia is Provincia => Boolean(provincia));
}

export function confirmadas(calendario: CalendarioEscolar): number {
	return Object.values(calendario.jurisdicciones).filter((jurisdiccion) => jurisdiccion.estado === 'oficial').length;
}

export function actualizadoVisible(calendario: CalendarioEscolar, jurisdiccion?: Jurisdiccion): string {
	return actualizadoDe(calendario, jurisdiccion);
}

export function marcasReceso(jurisdiccion: Jurisdiccion): { iso: string; nombre: string }[] {
	return recesosDe(jurisdiccion);
}

function inviernoConfirmado(jurisdiccion: Jurisdiccion | undefined): boolean {
	return Boolean(jurisdiccion?.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta);
}

/** Filas de la tabla nacional de vacaciones de invierno, por región. Oficiales primero. */
export function filasVacacionesInvierno(calendario: CalendarioEscolar) {
	return regionesEscolares.map((region) => ({
		...region,
		filas: region.slugs
			.map((slug) => {
				const provincia = provincias.find((item) => item.slug === slug);
				if (!provincia) throw new Error(`Falta la provincia ${slug}`);
				const jurisdiccion = calendario.jurisdicciones[slug];
				if (!jurisdiccion) throw new Error(`Falta el calendario de ${slug}`);
				const oficial = inviernoConfirmado(jurisdiccion);
				const previsto = !oficial && Boolean(jurisdiccion.invierno.desde);
				return {
					provincia,
					jurisdiccion,
					href: `/calendario-escolar-${calendario.anio}/${slug}/#invierno`,
					receso: oficial || previsto ? textoReceso(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta) : 'A confirmar',
					estado: oficial ? 'Oficial' : previsto ? 'Previsto' : 'A confirmar',
					oficial,
				};
			})
			.sort((a, b) => {
				const peso = (fila: { oficial: boolean; estado: string }) => (fila.oficial ? 0 : fila.estado === 'Previsto' ? 1 : 2);
				const diferencia = peso(a) - peso(b);
				if (diferencia !== 0) return diferencia;
				return nombreCalendario(a.provincia).localeCompare(nombreCalendario(b.provincia), 'es');
			}),
	}));
}

/** Respuesta directa bajo el H1 de vacaciones de invierno. */
export function introVacacionesInvierno(calendario: CalendarioEscolar): string {
	const anio = calendario.anio;
	const oficiales = provincias.filter((provincia) => inviernoConfirmado(calendario.jurisdicciones[provincia.slug]));
	const anunciados = provincias.filter((provincia) => {
		const item = calendario.jurisdicciones[provincia.slug];
		return Boolean(item && item.estado !== 'oficial' && item.invierno.desde);
	});
	const base = `Las vacaciones de invierno ${anio} en Argentina son de dos semanas y cada provincia define sus fechas.`;
	const extra = anunciados
		.map((provincia) => {
			const item = calendario.jurisdicciones[provincia.slug]!;
			if (item.invierno.hasta) return `${nombreCalendario(provincia)} tiene previsto el receso del ${rangoTarjeta(item.invierno.desde, item.invierno.hasta)}`;
			const partes = partesIso(item.invierno.desde!);
			return `${nombreCalendario(provincia)} tiene previsto el receso desde el ${fechaDiaMes(partes.dia, partes.mes)}, sin fecha de fin`;
		})
		.join('; ');
	if (oficiales.length === 0) {
		if (!extra) return `${base} Todavía ninguna jurisdicción publicó el receso; esta página no adelanta fechas estimadas.`;
		const pendientes = provincias.length - anunciados.length;
		return `${base} ${extra}. ${pendientes} jurisdicciones todavía no publicaron el calendario ${anio}.`;
	}
	const frases = oficiales.map((provincia) => {
		const item = calendario.jurisdicciones[provincia.slug]!;
		const lugar = provincia.slug === 'caba' ? 'la Ciudad de Buenos Aires' : nombreCalendario(provincia);
		return `${lugar} confirmó su receso del ${rangoTarjeta(item.invierno.desde, item.invierno.hasta)}`;
	});
	const confirmadas =
		frases.length === 1 ? frases[0]! : `${frases.slice(0, -1).join('; ')}; y ${frases.at(-1)}`;
	const pendientes = provincias.length - oficiales.length - anunciados.length;
	const previsto = extra ? ` ${extra}.` : '';
	if (pendientes === 0 && !extra) {
		return `${base} Ya hay fechas oficiales en las 24 jurisdicciones.`;
	}
	const cierrePendientesInvierno =
		pendientes === 0
			? ''
			: ` ${pendientes} ${pendientes === 1 ? 'jurisdicción todavía no publicó' : 'jurisdicciones todavía no publicaron'} el calendario ${anio}.`;
	if (oficiales.length === 1) {
		return `${base} Por ahora ${confirmadas}.${previsto}${cierrePendientesInvierno}`;
	}
	return `${base} Por ahora ${confirmadas}.${previsto}${cierrePendientesInvierno}`;
}

function respuestaInviernoProvincia(calendario: CalendarioEscolar, slug: string, etiqueta: string): string {
	const jurisdiccion = calendario.jurisdicciones[slug];
	if (jurisdiccion && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && !jurisdiccion.invierno.hasta) {
		return `El receso de invierno ${calendario.anio} en ${etiqueta} está previsto desde el ${fechaTarjeta(jurisdiccion.invierno.desde)}. No se anunció la fecha de fin y todavía no hay resolución.`;
	}
	if (slug === 'jujuy' && jurisdiccion && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${calendario.anio} en Jujuy van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026. Es la misma ventana que CABA.`;
	}
	if (slug === 'jujuy' && jurisdiccion && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `El receso de invierno ${calendario.anio} en Jujuy está previsto del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}. Lo anunció la ministra Daniela Teseira el 5 de diciembre de 2026, en Canal 7, y todavía no hay resolución. Es la misma ventana que CABA.`;
	}
	if (slug === 'la-pampa' && jurisdiccion && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${calendario.anio} en La Pampa van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive, según el anexo del CFE del 17 de diciembre de 2026.`;
	}
	if (slug === 'la-pampa' && jurisdiccion && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `El receso de invierno ${calendario.anio} en La Pampa está previsto del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive. Lo anunció el Ministerio de Educación el 9 de diciembre de 2026 y todavía no hay resolución ni el documento completo del calendario.`;
	}
	if (slug === 'san-juan' && jurisdiccion && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${calendario.anio} en San Juan van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive, según el anexo del CFE del 17 de diciembre de 2026.`;
	}
	if (slug === 'san-juan' && jurisdiccion && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `El receso de invierno ${calendario.anio} en San Juan está previsto del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive. Lo difundió Código Docente el 10 de diciembre de 2026, citando la Resolución N.º 23745-ME-2026, y el Ministerio todavía no la publicó.`;
	}
	if (slug === 'la-rioja' && jurisdiccion && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${calendario.anio} en La Rioja van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive, según la Resolución Ministerial Nº 2942. El segundo cuatrimestre va del 26 de julio al 26 de noviembre.`;
	}
	if (slug === 'la-rioja' && jurisdiccion && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `El receso de invierno ${calendario.anio} en La Rioja está previsto del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive. Lo difundió la prensa el 15 de diciembre de 2026 y el Ministerio de Educación todavía no publicó una resolución. El segundo cuatrimestre arranca el 26 de julio.`;
	}
	if (slug === 'santiago-del-estero' && jurisdiccion && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `El receso de invierno ${calendario.anio} en Santiago del Estero está previsto del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026. El fin del ciclo queda a confirmar.`;
	}
	if (inviernoConfirmado(jurisdiccion) && jurisdiccion) {
		if (slug === 'cordoba' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Córdoba van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}. Las clases vuelven el ${fechaSinAnio(VUELTA_CORDOBA_2027)}, según la Resolución 197/2026.`;
		}
		if (slug === 'catamarca' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Catamarca, en el período común, van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución RES-2026-34-E-CAT-SGE#MET. En el período especial el receso va del 31 de mayo al 23 de julio.`;
		}
		if (slug === 'chubut' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Chubut, en el período común, van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución ME N.º 755/26. En el período especial el receso va del 14 de junio al 23 de julio.`;
		}
		if (slug === 'santa-cruz' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Santa Cruz, en el período común, van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el Acuerdo CPE N.º 262/26. En El Chaltén el receso escolar va del 1 al 30 de julio.`;
		}
		if (slug === 'entre-rios' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Entre Ríos van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución CGE N.º 2242.`;
		}
		if (slug === 'corrientes' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Corrientes van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución Ministerial N.º 4379/26. Hay suspensión total de actividades, salvo Centros de Educación Física, escuelas agrotécnicas y EFA.`;
		}
		if (slug === 'san-luis' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en San Luis van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el Decreto N.º 16807/2026. El feriado del 9 de julio queda fuera del receso. En Inicial, el segundo tramo empieza el ${fechaSinAnio('2027-07-26')}.`;
		}
		if (slug === 'misiones' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Misiones van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución N.º 821/26, adherida por el CGE con la Resolución N.º 8053/26.`;
		}
		if (slug === 'salta' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Salta, en el régimen común, van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución N.º 093/26 del Ministerio de Educación y Cultura.`;
		}
		if (slug === 'rio-negro' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Río Negro, en el período común, van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución N.º 6550/26. En el período RIE el receso va del 1 al 30 de julio.`;
		}
		if (slug === 'santa-fe' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Santa Fe van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anuncio del Ministerio de Educación del 11 de diciembre de 2026. No se publicó número de resolución.`;
		}
		if (slug === 'chaco' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Chaco van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución N.º 6188-26 del Ministerio de Educación, Cultura, Ciencia y Tecnología.`;
		}
		if (slug === 'formosa' && calendario.anio === 2027) {
			return `Las vacaciones de invierno ${calendario.anio} en Formosa van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, para todos los niveles, según la Resolución N.º 3963/26 del Ministerio de Cultura y Educación.`;
		}
		if (['buenos-aires', 'neuquen', 'tierra-del-fuego', 'tucuman'].includes(slug) && calendario.anio === 2027) {
			const etiquetaCfe = slug === 'buenos-aires' ? 'la Provincia de Buenos Aires' : slug === 'tierra-del-fuego' ? 'Tierra del Fuego' : slug === 'neuquen' ? 'Neuquén' : 'Tucumán';
			return `Las vacaciones de invierno ${calendario.anio} en ${etiquetaCfe} van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026.`;
		}
		const segun = slug === 'caba' ? 'la Agenda Educativa' : organismoCorto(provincias.find((item) => item.slug === slug)!);
		return `Las vacaciones de invierno ${calendario.anio} en ${etiqueta} van del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según ${segun}.`;
	}
	return `Todavía no está confirmado; lo actualizamos apenas el ministerio publique el calendario ${calendario.anio}.`;
}

export function preguntasVacacionesInvierno(calendario: CalendarioEscolar): { q: string; a: string }[] {
	const anio = calendario.anio;
	const oficiales = provincias.filter((provincia) => inviernoConfirmado(calendario.jurisdicciones[provincia.slug]));
	const nombres = oficiales.map((provincia) => nombreCalendario(provincia));
	const anunciados = provincias.filter((provincia) => {
		const item = calendario.jurisdicciones[provincia.slug];
		return Boolean(item && item.estado !== 'oficial' && item.invierno.desde);
	});
	const fraseAnuncio = anunciados
		.map((provincia) => {
			const item = calendario.jurisdicciones[provincia.slug]!;
			if (item.invierno.hasta) return `${nombreCalendario(provincia)} tiene previsto el receso del ${rangoTarjeta(item.invierno.desde, item.invierno.hasta)}`;
			return `${nombreCalendario(provincia)} tiene previsto el receso desde el ${fechaTarjeta(item.invierno.desde)}`;
		})
		.join('. ');
	const pendientesInvierno = provincias.length - oficiales.length - anunciados.length;
	const resto = fraseAnuncio
		? pendientesInvierno === 0
			? `${fraseAnuncio}.`
			: `${fraseAnuncio}. En el resto de las provincias el receso sigue a confirmar.`
		: pendientesInvierno === 0
			? 'Las 24 jurisdicciones ya tienen fecha de receso.'
			: 'En el resto de las provincias el receso sigue a confirmar.';
	const cuando =
		oficiales.length === 0
			? fraseAnuncio
				? pendientesInvierno === 0
					? `${fraseAnuncio}.`
					: `${fraseAnuncio}. En el resto de las provincias el receso sigue a confirmar.`
				: `Las vacaciones de invierno ${anio} las define cada jurisdicción. Todavía no hay fechas oficiales cargadas.`
			: oficiales.length === 1
				? `Por ahora solo ${nombres[0]} confirmó el receso: del ${rangoTarjeta(calendario.jurisdicciones[oficiales[0]!.slug]!.invierno.desde, calendario.jurisdicciones[oficiales[0]!.slug]!.invierno.hasta)}. ${resto}`
				: `Ya hay fechas oficiales en ${enumerar(nombres)}. ${resto}`;
	const quienes =
		oficiales.length === 0
			? `Todavía ninguna provincia confirmó las vacaciones de invierno ${anio}.`
			: `Por ahora, ${enumerar(nombres)}.`;
	return [
		{ q: `¿Cuándo son las vacaciones de invierno ${anio}?`, a: cuando },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Buenos Aires?`, a: respuestaInviernoProvincia(calendario, 'buenos-aires', 'la Provincia de Buenos Aires') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en CABA?`, a: respuestaInviernoProvincia(calendario, 'caba', 'CABA') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Córdoba?`, a: respuestaInviernoProvincia(calendario, 'cordoba', 'Córdoba') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Mendoza?`, a: respuestaInviernoProvincia(calendario, 'mendoza', 'Mendoza') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Santa Fe?`, a: respuestaInviernoProvincia(calendario, 'santa-fe', 'Santa Fe') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en San Luis?`, a: respuestaInviernoProvincia(calendario, 'san-luis', 'San Luis') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Catamarca?`, a: respuestaInviernoProvincia(calendario, 'catamarca', 'Catamarca') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Chubut?`, a: respuestaInviernoProvincia(calendario, 'chubut', 'Chubut') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Santa Cruz?`, a: respuestaInviernoProvincia(calendario, 'santa-cruz', 'Santa Cruz') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Entre Ríos?`, a: respuestaInviernoProvincia(calendario, 'entre-rios', 'Entre Ríos') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Corrientes?`, a: respuestaInviernoProvincia(calendario, 'corrientes', 'Corrientes') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Misiones?`, a: respuestaInviernoProvincia(calendario, 'misiones', 'Misiones') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Salta?`, a: respuestaInviernoProvincia(calendario, 'salta', 'Salta') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Río Negro?`, a: respuestaInviernoProvincia(calendario, 'rio-negro', 'Río Negro') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Chaco?`, a: respuestaInviernoProvincia(calendario, 'chaco', 'Chaco') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Formosa?`, a: respuestaInviernoProvincia(calendario, 'formosa', 'Formosa') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Jujuy?`, a: respuestaInviernoProvincia(calendario, 'jujuy', 'Jujuy') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en La Pampa?`, a: respuestaInviernoProvincia(calendario, 'la-pampa', 'La Pampa') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en San Juan?`, a: respuestaInviernoProvincia(calendario, 'san-juan', 'San Juan') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en La Rioja?`, a: respuestaInviernoProvincia(calendario, 'la-rioja', 'La Rioja') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Tucumán?`, a: respuestaInviernoProvincia(calendario, 'tucuman', 'Tucumán') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Neuquén?`, a: respuestaInviernoProvincia(calendario, 'neuquen', 'Neuquén') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Tierra del Fuego?`, a: respuestaInviernoProvincia(calendario, 'tierra-del-fuego', 'Tierra del Fuego') },
		{ q: `¿Cuándo son las vacaciones de invierno ${anio} en Santiago del Estero?`, a: respuestaInviernoProvincia(calendario, 'santiago-del-estero', 'Santiago del Estero') },
		{
			q: '¿Cuánto duran las vacaciones de invierno?',
			a: 'Suelen durar dos semanas. Cada ministerio provincial fija las fechas exactas del receso; esta página no estima turnos ni adelanta fechas.',
		},
		{ q: `¿Qué provincias ya confirmaron las vacaciones de invierno ${anio}?`, a: quienes },
	];
}

export function textoCfeInvierno(calendario: CalendarioEscolar): string | null {
	const cfe = calendario.cfeInvierno;
	if (!cfe || cfe.turnos.length === 0) return null;
	const turnos = cfe.turnos.map((turno) => `${turno.nombre}: del ${rangoTarjeta(turno.desde, turno.hasta)}`).join('; ');
	const notas = cfe.notas ? ` ${cfe.notas}` : '';
	return `El Consejo Federal de Educación anunció turnos de invierno ${calendario.anio}: ${turnos}.${notas}`;
}

/** Texto corto de la sección de invierno en cada página de provincia. */
export function textoSeccionInvierno(provincia: Provincia, jurisdiccion: Jurisdiccion, anio: number): string {
	if (provincia.slug === 'caba') return inviernoCaba(jurisdiccion, anio);
	if (provincia.slug === 'cordoba' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		const vuelta = anio === 2027 ? ` Las clases vuelven el ${fechaSinAnio(VUELTA_CORDOBA_2027)}.` : '';
		return `Las vacaciones de invierno ${anio} en Córdoba son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}.${vuelta} Según la Resolución 197/2026 del Ministerio de Educación.`;
	}
	if (provincia.slug === 'mendoza' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Mendoza son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución 7715-DGE de la Dirección General de Escuelas.`;
	}
	if (provincia.slug === 'catamarca' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Catamarca, en el período común, son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución RES-2026-34-E-CAT-SGE#MET. En el período especial el receso va del 31 de mayo al 23 de julio.`;
	}
	if (provincia.slug === 'chubut' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Chubut, en el período común, son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución ME N.º 755/26. En el período especial el receso va del 14 de junio al 23 de julio.`;
	}
	if (provincia.slug === 'santa-cruz' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Santa Cruz, en el período común, son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el Acuerdo CPE N.º 262/26. En El Chaltén el receso escolar va del 1 al 30 de julio.`;
	}
	if (provincia.slug === 'entre-rios' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Entre Ríos son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución CGE N.º 2242 del Consejo General de Educación.`;
	}
	if (provincia.slug === 'corrientes' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Corrientes son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución Ministerial N.º 4379/26. Hay suspensión total de actividades, salvo Centros de Educación Física, escuelas agrotécnicas y EFA.`;
	}
	if (provincia.slug === 'corrientes' && jurisdiccion.estado !== 'oficial' && !jurisdiccion.invierno.desde && !jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Corrientes todavía no tienen fecha. La ministra Ana Miño no anunció el receso ni un turno el 1 de diciembre de 2026, y esta página no muestra un receso estimado.`;
	}
	if (provincia.slug === 'san-luis' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en San Luis son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el Decreto N.º 16807/2026. El feriado del 9 de julio queda fuera del receso. En Inicial, el segundo tramo empieza el ${fechaSinAnio('2027-07-26')}.`;
	}
	if (provincia.slug === 'misiones' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Misiones son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución N.º 821/26, adherida por el Consejo General de Educación con la Resolución N.º 8053/26.`;
	}
	if (provincia.slug === 'salta' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Salta, en el régimen común, son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución N.º 093/26 del Ministerio de Educación y Cultura.`;
	}
	if (provincia.slug === 'rio-negro' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Río Negro, en el período común, son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución N.º 6550/26. En el período RIE el receso va del 1 al 30 de julio.`;
	}
	if (provincia.slug === 'santa-fe' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Santa Fe son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anuncio del Ministerio de Educación del 11 de diciembre de 2026. No se publicó número de resolución.`;
	}
	if (provincia.slug === 'chaco' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Chaco son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según la Resolución N.º 6188-26 del Ministerio de Educación, Cultura, Ciencia y Tecnología.`;
	}
	if (provincia.slug === 'formosa' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Formosa son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, para todos los niveles, según la Resolución N.º 3963/26 del Ministerio de Cultura y Educación.`;
	}
	if (provincia.slug === 'buenos-aires' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en la Provincia de Buenos Aires son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026.`;
	}
	if (provincia.slug === 'neuquen' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Neuquén son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026.`;
	}
	if (provincia.slug === 'tierra-del-fuego' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Tierra del Fuego son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026. El anexo marca el receso del 12 al 30 de julio.`;
	}
	if (provincia.slug === 'santiago-del-estero' && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Santiago del Estero están previstas del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026. El fin del ciclo queda a confirmar.`;
	}
	if (provincia.slug === 'jujuy' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Jujuy son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026. Es la misma ventana que CABA.`;
	}
	if (provincia.slug === 'jujuy' && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Jujuy están previstas del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}. Lo anunció la ministra Daniela Teseira el 5 de diciembre de 2026 y todavía no hay resolución. Es la misma ventana que CABA, más tarde que el receso de la mayoría de las provincias.`;
	}
	if (provincia.slug === 'la-pampa' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en La Pampa son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive, según el anexo del CFE del 17 de diciembre de 2026.`;
	}
	if (provincia.slug === 'la-pampa' && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en La Pampa están previstas del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive. Lo anunció el Ministerio de Educación el 9 de diciembre de 2026 y todavía no hay resolución. El documento completo del calendario se publicará en educacion.lapampa.edu.ar.`;
	}
	if (provincia.slug === 'san-juan' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en San Juan son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive, según el anexo del CFE del 17 de diciembre de 2026.`;
	}
	if (provincia.slug === 'san-juan' && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en San Juan están previstas del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive. Lo difundió Código Docente el 10 de diciembre de 2026, citando la Resolución N.º 23745-ME-2026, y el Ministerio todavía no la publicó.`;
	}
	if (provincia.slug === 'la-rioja' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en La Rioja son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive, según la Resolución Ministerial Nº 2942. El segundo cuatrimestre va del 26 de julio al 26 de noviembre.`;
	}
	if (provincia.slug === 'la-rioja' && jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en La Rioja están previstas del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, inclusive. Lo difundió la prensa el 15 de diciembre de 2026 y el Ministerio de Educación todavía no publicó una resolución. El segundo cuatrimestre arranca el 26 de julio.`;
	}
	if (provincia.slug === 'tucuman' && jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Tucumán son del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}, según el anexo del CFE del 17 de diciembre de 2026.`;
	}
	if (provincia.slug === 'tucuman' && jurisdiccion.estado !== 'oficial' && !jurisdiccion.invierno.desde && !jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en Tucumán todavía no tienen fecha. La ministra Susana Montaldo anunció el inicio de clases y no informó el receso. Esta página no muestra un receso estimado.`;
	}
	const lugar = lugarCalendario(provincia);
	const segun = organismoCorto(provincia);
	if (jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && !jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en ${lugar} están previstas desde el ${fechaTarjeta(jurisdiccion.invierno.desde)}. ${sujetoOrganismo(provincia)} no anunció la fecha de fin y todavía no hay resolución.`;
	}
	if (jurisdiccion.estado !== 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en ${lugar} están previstas del ${rangoTarjeta(jurisdiccion.invierno.desde, jurisdiccion.invierno.hasta)}. ${sujetoOrganismo(provincia)} lo anunció y todavía no hay resolución.`;
	}
	if (jurisdiccion.estado === 'oficial' && jurisdiccion.invierno.desde && jurisdiccion.invierno.hasta) {
		return `Las vacaciones de invierno ${anio} en ${lugar} son del ${fechaTarjeta(jurisdiccion.invierno.desde)} al ${fechaTarjeta(jurisdiccion.invierno.hasta)}, según ${segun}.`;
	}
	return `Las vacaciones de invierno ${anio} en ${lugar} todavía no tienen fecha. ${sujetoOrganismo(provincia)} no publicó el calendario ${anio}, y esta página no muestra un receso estimado.`;
}
