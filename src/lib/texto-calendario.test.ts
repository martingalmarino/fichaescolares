import { describe, expect, it } from 'vitest';
import { calendarioDe } from '../data/calendario-escolar';
import { provincias } from '../data/provincias';
import { contarPalabras } from './meta';
import { cuadroBuenosAires, fechaCorta, filasResumen, filasVacacionesInvierno, hitosMendoza, introBuenosAires, introCaba, introCalendarioNacional, introCordoba, introProvincia, introVacacionesInvierno, inviernoCaba, keywordsCatamarca, keywordsChaco, keywordsChubut, keywordsFormosa, keywordsCordoba, keywordsCorrientes, keywordsEntreRios, keywordsMisiones, keywordsRioNegro, keywordsSalta, keywordsMendoza, keywordsProvincia, keywordsSanLuis, keywordsSantaCruz, keywordsJujuy, keywordsLaPampa, keywordsLaRioja, keywordsSanJuan, keywordsSantaFe, keywordsTucuman, preguntasBuenosAires, preguntasCaba, preguntasCordoba, preguntasNacional, preguntasProvincia, preguntasVacacionesInvierno, regionesEscolares, textoSeccionInvierno } from './texto-calendario';

describe('grilla del calendario', () => {
	it('formatea la fecha corta de la tarjeta', () => {
		expect(fechaCorta('2027-03-01')).toBe('1 mar');
		expect(fechaCorta('2027-07-17')).toBe('17 jul');
		expect(fechaCorta('2027-12-11')).toBe('11 dic');
	});

	it('reparte las 24 provincias en Centro, NOA, NEA, Cuyo y Patagonia', () => {
		expect(regionesEscolares.map((region) => region.slugs.length)).toEqual([6, 6, 4, 3, 5]);
		const slugs = regionesEscolares.flatMap((region) => [...region.slugs]);
		expect(new Set(slugs).size).toBe(24);
		expect([...slugs].sort()).toEqual(provincias.map((provincia) => provincia.slug).sort());
	});

	it('responde el inicio 2027 con veintitrés calendarios oficiales y Santiago del Estero anunciada', () => {
		const calendario = calendarioDe(2027);
		const intro = introCalendarioNacional(calendario);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('lunes 22 de febrero de 2027');
		expect(intro).toContain('martes 2 de marzo de 2027');
		expect(intro).toContain('Santiago del Estero anunció fechas, sin resolución');
		expect(intro).not.toContain('La Rioja');
		expect(intro).not.toContain('Santa Fe anunció');
		expect(intro).not.toContain('Jujuy, La Pampa');
		expect(intro).not.toContain('jurisdicciones figuran como a confirmar');
		expect(intro).not.toContain('San Luis y Santa Fe anunciaron');
		expect(intro).not.toContain('solo CABA');

		const filas = filasResumen(calendario);
		expect(filas).toHaveLength(24);
		const caba = filas.find((fila) => fila.provincia.slug === 'caba');
		expect(caba).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '19 al 30 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const cordoba = filas.find((fila) => fila.provincia.slug === 'cordoba');
		expect(cordoba).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const santaFe = filas.find((fila) => fila.provincia.slug === 'santa-fe');
		expect(santaFe).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const mendoza = filas.find((fila) => fila.provincia.slug === 'mendoza');
		expect(mendoza).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '5 al 16 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const corrientes = filas.find((fila) => fila.provincia.slug === 'corrientes');
		expect(corrientes).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const entreRios = filas.find((fila) => fila.provincia.slug === 'entre-rios');
		expect(entreRios).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'miércoles 22 de diciembre de 2027',
		});
		const chubut = filas.find((fila) => fila.provincia.slug === 'chubut');
		expect(chubut).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 22 de febrero de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const santaCruz = filas.find((fila) => fila.provincia.slug === 'santa-cruz');
		expect(santaCruz).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const catamarca = filas.find((fila) => fila.provincia.slug === 'catamarca');
		expect(catamarca).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const sanLuis = filas.find((fila) => fila.provincia.slug === 'san-luis');
		expect(sanLuis).toMatchObject({
			estado: 'Oficial',
			inicio: 'miércoles 24 de febrero de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const tucuman = filas.find((fila) => fila.provincia.slug === 'tucuman');
		expect(tucuman).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const jujuy = filas.find((fila) => fila.provincia.slug === 'jujuy');
		expect(jujuy).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '19 al 30 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const laPampa = filas.find((fila) => fila.provincia.slug === 'la-pampa');
		expect(laPampa).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'jueves 23 de diciembre de 2027',
		});
		const laRioja = filas.find((fila) => fila.provincia.slug === 'la-rioja');
		expect(laRioja).toMatchObject({
			estado: 'Oficial',
			inicio: 'martes 2 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 3 de diciembre de 2027',
		});
		const sanJuan = filas.find((fila) => fila.provincia.slug === 'san-juan');
		expect(sanJuan).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const buenosAires = filas.find((fila) => fila.provincia.slug === 'buenos-aires');
		expect(buenosAires).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '19 al 30 de julio',
			fin: 'martes 21 de diciembre de 2027',
		});
		const neuquen = filas.find((fila) => fila.provincia.slug === 'neuquen');
		expect(neuquen).toMatchObject({
			estado: 'Oficial',
			inicio: 'jueves 25 de febrero de 2027',
			invierno: '12 al 23 de julio',
			fin: 'miércoles 22 de diciembre de 2027',
		});
		const tierraDelFuego = filas.find((fila) => fila.provincia.slug === 'tierra-del-fuego');
		expect(tierraDelFuego).toMatchObject({
			estado: 'Oficial',
			inicio: 'miércoles 24 de febrero de 2027',
			invierno: '12 al 30 de julio',
			fin: 'jueves 23 de diciembre de 2027',
		});
		const santiago = filas.find((fila) => fila.provincia.slug === 'santiago-del-estero');
		expect(santiago).toMatchObject({
			estado: 'Anunciado',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '19 al 30 de julio',
			fin: 'A definir',
		});
		const misiones = filas.find((fila) => fila.provincia.slug === 'misiones');
		expect(misiones).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'jueves 16 de diciembre de 2027',
		});
		const salta = filas.find((fila) => fila.provincia.slug === 'salta');
		expect(salta).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const rioNegro = filas.find((fila) => fila.provincia.slug === 'rio-negro');
		expect(rioNegro).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'miércoles 15 de diciembre de 2027',
		});
		const chaco = filas.find((fila) => fila.provincia.slug === 'chaco');
		expect(chaco).toMatchObject({
			estado: 'Oficial',
			inicio: 'lunes 1 de marzo de 2027',
			invierno: '19 al 30 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const formosa = filas.find((fila) => fila.provincia.slug === 'formosa');
		expect(formosa).toMatchObject({
			estado: 'Oficial',
			inicio: 'martes 2 de marzo de 2027',
			invierno: '12 al 23 de julio',
			fin: 'viernes 17 de diciembre de 2027',
		});
		const pendientes = filas.filter((fila) => !['buenos-aires', 'caba', 'catamarca', 'chaco', 'cordoba', 'corrientes', 'entre-rios', 'formosa', 'jujuy', 'la-pampa', 'la-rioja', 'neuquen', 'san-juan', 'santa-fe', 'mendoza', 'misiones', 'chubut', 'santa-cruz', 'san-luis', 'salta', 'rio-negro', 'santiago-del-estero', 'tierra-del-fuego', 'tucuman'].includes(fila.provincia.slug));
		expect(pendientes).toHaveLength(0);
		expect(filas.map((fila) => fila.href).sort()).toEqual(provincias.map((provincia) => `/calendario-escolar-2027/${provincia.slug}/`).sort());

		const preguntas = preguntasNacional(calendario);
		expect(preguntas.map((item) => item.q)).toEqual([
			'¿Cuándo empieza el ciclo lectivo 2027?',
			'¿Cuándo son las vacaciones de invierno 2027?',
			'¿Cuántos días de clase hay en 2027?',
			'¿Cuándo se publica el calendario oficial?',
			'¿Qué provincias ya publicaron el calendario escolar 2027?',
		]);
		expect(preguntas[0]?.a).toContain('Ya hay inicio oficial en');
		expect(preguntas[0]?.a).toContain('Buenos Aires');
		expect(preguntas[0]?.a).toContain('Neuquén');
		expect(preguntas[0]?.a).toContain('Tierra del Fuego');
		expect(preguntas[0]?.a).toContain('Jujuy');
		expect(preguntas[0]?.a).toContain('Tucumán');
		expect(preguntas[0]?.a).not.toContain('Mendoza anunció');
		expect(preguntas[0]?.a).not.toContain('Tucumán anunció');
		expect(preguntas[0]?.a).not.toContain('Jujuy anunció');
		expect(preguntas[0]?.a).toContain('La Rioja');
		expect(preguntas[0]?.a).not.toContain('La Rioja anunció');
		expect(preguntas[0]?.a).toContain('Santiago del Estero anunció el inicio el lunes 1 de marzo de 2027, sin resolución');
		expect(preguntas[0]?.a).not.toContain('El resto de las jurisdicciones sigue a confirmar');
		expect(preguntas[1]?.a).not.toContain('En el resto de las provincias siguen a confirmar');
		expect(preguntas[3]?.a).toContain('Santiago del Estero anunció fechas y todavía no publicó una resolución');
		expect(preguntas[3]?.a).not.toContain('El resto sigue a confirmar');
		expect(preguntas[1]?.a).not.toContain('En Mendoza el receso anunciado');
		expect(preguntas[1]?.a).toContain('Buenos Aires');
		expect(preguntas[1]?.a).toContain('La Rioja');
		expect(preguntas[1]?.a).not.toContain('En La Rioja el receso anunciado');
		expect(preguntas[1]?.a).toContain('En Santiago del Estero el receso anunciado es del 19 al 30 de julio, sin resolución');
		expect(preguntas[1]?.a).not.toContain('En Jujuy el receso anunciado');
		expect(preguntas.at(-1)?.a).toContain('Buenos Aires (clases del 1 de marzo al 21 de diciembre)');
		expect(preguntas.at(-1)?.a).toContain('Neuquén (clases del 25 de febrero al 22 de diciembre)');
		expect(preguntas.at(-1)?.a).toContain('Tierra del Fuego (clases del 24 de febrero al 23 de diciembre)');
		expect(preguntas.at(-1)?.a).toContain('La Rioja (clases del 2 de marzo al 3 de diciembre)');
		expect(preguntas.at(-1)?.a).toContain('Santiago del Estero anunció fechas del ciclo y todavía no publicó una resolución.');
		expect(preguntas.at(-1)?.a).not.toContain('La Rioja y Santiago del Estero');
	});

	it('responde el inicio 2027 de Buenos Aires con las fechas oficiales del anexo CFE', () => {
		const jurisdiccion = calendarioDe(2027).jurisdicciones['buenos-aires']!;
		const intro = introBuenosAires(jurisdiccion, 2027);
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('19 al 30 de julio');
		expect(intro).toContain('martes 21 de diciembre');
		expect(intro).toContain('anexo del CFE');
		expect(intro).toContain('abc.gob.ar');
		expect(intro).not.toContain('todavía no publicó');

		const cuadro = cuadroBuenosAires(jurisdiccion);
		expect(cuadro.map((fila) => fila.clave)).toEqual(['Inicio de clases', 'Vacaciones de invierno', 'Fin de clases']);
		expect(cuadro.every((fila) => fila.inicial !== 'A confirmar' && fila.primaria !== 'A confirmar' && fila.secundaria !== 'A confirmar')).toBe(true);

		const preguntas = preguntasBuenosAires(jurisdiccion, 2027);
		expect(preguntas.map((item) => item.q)).toEqual([
			'¿Cuándo empieza el ciclo lectivo 2027 en PBA?',
			'¿Cuándo son las vacaciones de invierno 2027 en Buenos Aires?',
			'¿Cuándo terminan las clases 2027?',
		]);
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/caba/"');
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[1]?.a).toContain('19 de julio de 2027');
		expect(preguntas[2]?.a).toContain('21 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('no trae fecha de presentación de docentes');
	});

	it('explica la Agenda Educativa 2027 de CABA con las fechas oficiales', () => {
		const jurisdiccion = calendarioDe(2027).jurisdicciones.caba!;
		const intro = introCaba(jurisdiccion, 2027, '2026-10-30');
		expect(intro).toBe(
			'Las clases 2027 en la Ciudad de Buenos Aires empiezan el lunes 1 de marzo en nivel inicial y primario, y el miércoles 3 de marzo en secundario. El receso de invierno es del 19 al 30 de julio, y el ciclo lectivo termina el viernes 17 de diciembre. Los docentes vuelven a las escuelas el 10 de febrero. Fuente: Gobierno de la Ciudad, 30/10/2026.',
		);

		expect(inviernoCaba(jurisdiccion, 2027)).toContain('19 de julio de 2027');
		expect(inviernoCaba(jurisdiccion, 2027)).toContain('30 de julio de 2027');

		const preguntas = preguntasCaba(jurisdiccion, 2027);
		expect(preguntas.map((item) => item.q)).toEqual([
			'¿Cuándo empiezan las clases 2027 en CABA?',
			'¿Cuándo empieza el secundario 2027 en CABA?',
			'¿Cuándo son las vacaciones de invierno 2027 en CABA?',
			'¿Cuándo terminan las clases 2027 en CABA?',
			'¿Cuándo vuelven los docentes en 2027?',
		]);
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/buenos-aires/"');
		expect(preguntas[1]?.a).toContain('miércoles 3 de marzo');
		expect(preguntas[4]?.a).toContain('10 de febrero de 2027');
	});

	it('explica el calendario oficial 2027 de Córdoba', () => {
		const jurisdiccion = calendarioDe(2027).jurisdicciones.cordoba!;
		expect(introCordoba(jurisdiccion, 2027)).toBe(
			'Las clases 2027 en Córdoba comienzan el lunes 1 de marzo y terminan el viernes 17 de diciembre. Las vacaciones de invierno son del 12 al 23 de julio, según la Resolución 197/2026 del Ministerio de Educación.',
		);
		const preguntas = preguntasCordoba(jurisdiccion, 2027);
		expect(preguntas.map((item) => item.q)).toEqual([
			'¿Cuándo empiezan las clases 2027 en Córdoba?',
			'¿Cuándo son las vacaciones de invierno 2027 en Córdoba?',
			'¿Cuándo terminan las clases 2027 en Córdoba?',
			'¿Cuándo vuelven los docentes?',
			'¿Cuántos días de clase hay?',
		]);
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo');
		expect(preguntas[1]?.a).toContain('12 al 23 de julio');
		expect(preguntas[1]?.a).toContain('lunes 26 de julio');
		expect(preguntas[2]?.a).toContain('viernes 17 de diciembre');
		expect(preguntas[3]?.a).toContain('lunes 15 de febrero de 2027');
		expect(preguntas[4]?.a).toContain('190');
		expect(preguntas.map((item) => item.a).join(' ')).not.toMatch(/a confirmar/i);
		expect(keywordsCordoba(2027)).toEqual([
			'calendario escolar 2027 córdoba',
			'inicio de clases 2027 córdoba',
			'vacaciones de invierno 2027 córdoba',
			'fin de clases 2027 córdoba',
			'resolución 197/2026',
		]);
	});

	it('responde el inicio de cada provincia sin fechas que el organismo no publicó', () => {
		const calendario = calendarioDe(2027);
		for (const provincia of provincias) {
			if (['caba', 'buenos-aires', 'catamarca', 'chaco', 'cordoba', 'corrientes', 'entre-rios', 'formosa', 'jujuy', 'la-pampa', 'la-rioja', 'neuquen', 'san-juan', 'santa-fe', 'mendoza', 'misiones', 'chubut', 'santa-cruz', 'san-luis', 'salta', 'rio-negro', 'santiago-del-estero', 'tierra-del-fuego', 'tucuman'].includes(provincia.slug)) continue;
			const jurisdiccion = calendario.jurisdicciones[provincia.slug]!;
			const intro = introProvincia(provincia, jurisdiccion, 2027);
			const palabras = contarPalabras(intro);
			expect(palabras, provincia.slug).toBeGreaterThanOrEqual(40);
			expect(palabras, provincia.slug).toBeLessThanOrEqual(60);
			expect(intro, provincia.slug).toContain('todavía no publicó');
			expect(intro, provincia.slug).toContain('no adelanta fechas estimadas');
			expect(intro, provincia.slug).not.toMatch(/\d{1,2} de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/);
			const preguntas = preguntasProvincia(provincia, jurisdiccion, 2027);
			expect(preguntas[0]?.q, provincia.slug).toContain('empiezan las clases');
			expect(preguntas[1]?.q, provincia.slug).toContain('vacaciones de invierno');
			expect(preguntas[2]?.q, provincia.slug).toContain('terminan las clases');
			expect(preguntas.slice(0, 3).every((item) => !/empiezan el \d/.test(item.a)), provincia.slug).toBe(true);
		}
		const mendoza = provincias.find((provincia) => provincia.slug === 'mendoza')!;
		expect(introProvincia(mendoza, calendario.jurisdicciones.mendoza!, 2027)).toContain('Dirección General de Escuelas (DGE)');
		expect(keywordsProvincia(mendoza, 2027)).toEqual([
			'calendario escolar 2027 mendoza',
			'inicio de clases 2027 mendoza',
			'ciclo lectivo 2027 mendoza',
			'vacaciones de invierno 2027 mendoza',
		]);
	});

	it('explica el calendario oficial 2027 de Santa Fe anunciado por el Gobierno', () => {
		const santaFe = provincias.find((provincia) => provincia.slug === 'santa-fe')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones['santa-fe']!;
		const intro = introProvincia(santaFe, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Santa Fe 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('Inicial, Primario y Especial');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('viernes 17 de diciembre');
		expect(intro).toContain('190 días');
		expect(intro).toContain('José Goity');
		expect(intro).toContain('11 de diciembre de 2026');
		expect(intro).not.toContain('a definir');
		expect(intro).not.toContain('Todavía no hay resolución');
		const preguntas = preguntasProvincia(santaFe, jurisdiccion, 2027);
		expect(preguntas[0]?.q).toBe('¿Cuándo empiezan las clases en Santa Fe 2027?');
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('lunes 8 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('lunes 12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('viernes 23 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('viernes 17 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('viernes 10 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('190');
		expect(preguntas[3]?.a).toContain('lunes 22 de marzo de 2027');
		expect(preguntas[3]?.a).toContain('EEMPA');
		expect(preguntas[4]?.a).toContain('No se publicó');
		expect(preguntas[4]?.a).not.toMatch(/\d{1,2} de febrero/);
		expect(preguntas[5]?.a).toContain('Sí.');
		expect(preguntas[5]?.a).toContain('No se publicó número de resolución');
		expect(preguntas[5]?.a).toContain('santafe.gov.ar');
		expect(preguntas[5]?.a).toContain('href="/calendario-escolar-2027/cordoba/"');
		expect(preguntas.map((item) => item.a).join(' ')).not.toMatch(/a definir|Rafaela Noticias/i);
		expect(textoSeccionInvierno(santaFe, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(santaFe, jurisdiccion, 2027)).not.toContain('a definir');
		expect(keywordsSantaFe(2027)).toContain('calendario escolar 2027 santa fe');
	});

	it('explica el calendario oficial 2027 de Corrientes por la Resolución 4379/26', () => {
		const corrientes = provincias.find((provincia) => provincia.slug === 'corrientes')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.corrientes!;
		const intro = introProvincia(corrientes, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Corrientes 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('viernes 17 de diciembre');
		expect(intro).toContain('Resolución Ministerial N.º 4379/26');
		expect(intro).toContain('12 de febrero');
		expect(intro).not.toContain('todavía no hay resolución');
		expect(intro).not.toContain('29 de marzo');
		const preguntas = preguntasProvincia(corrientes, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('12 de julio');
		expect(preguntas[1]?.a).toContain('EFA');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('17 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('10 de diciembre');
		expect(preguntas[3]?.a).toContain('12 de febrero');
		expect(preguntas[3]?.a).toContain('10 de febrero');
		expect(preguntas[3]?.a).toContain('no es la vuelta de los docentes');
		expect(preguntas[4]?.a).toContain('29 de marzo');
		expect(preguntas[4]?.a).toContain('27 de noviembre');
		expect(preguntas[5]?.a).toContain('4379/26');
		expect(preguntas[5]?.a).toContain('Calendario-2027.pdf');
		expect(textoSeccionInvierno(corrientes, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(corrientes, jurisdiccion, 2027)).toContain('EFA');
		expect(keywordsCorrientes(2027)).toContain('resolución 4379/26');
	});

	it('explica el calendario oficial 2027 de Entre Ríos por la Resolución CGE 2242', () => {
		const entreRios = provincias.find((provincia) => provincia.slug === 'entre-rios')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones['entre-rios']!;
		const intro = introProvincia(entreRios, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Entre Ríos 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('miércoles 22 de diciembre');
		expect(intro).toContain('Resolución CGE N.º 2242');
		expect(intro).toContain('11 de febrero');
		expect(intro).not.toContain('17 de diciembre');
		expect(intro).not.toContain('7 de diciembre');
		const preguntas = preguntasProvincia(entreRios, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('12 de julio');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('22 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('7 de diciembre');
		expect(preguntas[3]?.a).toContain('11 de febrero');
		expect(preguntas[3]?.a).toContain('16 de febrero');
		expect(preguntas[4]?.a).toContain('8 de marzo');
		expect(preguntas[4]?.a).toContain('26 de noviembre');
		expect(preguntas[5]?.a).toContain('2242');
		expect(preguntas[5]?.a).toContain('Resolucion-2242_26-CGE.pdf');
		expect(textoSeccionInvierno(entreRios, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(entreRios, jurisdiccion, 2027)).toContain('2242');
		expect(keywordsEntreRios(2027)).toContain('resolución cge 2242');
	});

	it('explica el calendario oficial 2027 de Misiones por las resoluciones 821/26 y CGE 8053/26', () => {
		const misiones = provincias.find((provincia) => provincia.slug === 'misiones')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.misiones!;
		const intro = introProvincia(misiones, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Misiones 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('jueves 16 de diciembre');
		expect(intro).toContain('Resolución N.º 821/26');
		expect(intro).toContain('Resolución CGE N.º 8053/26');
		expect(intro).toContain('martes 23 de febrero');
		expect(intro).toContain('cierre administrativo');
		expect(intro).not.toContain('15 de diciembre');
		expect(intro).not.toMatch(/acompañamiento/i);
		const preguntas = preguntasProvincia(misiones, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[0]?.a).toContain('821/26');
		expect(preguntas[0]?.a).toContain('8053/26');
		expect(preguntas[1]?.a).toContain('12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('23 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('viernes 3 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('jueves 16 de diciembre de 2027');
		expect(preguntas[3]?.a).toContain('martes 23 de febrero de 2027');
		expect(preguntas[3]?.a).toContain('jueves 25 de febrero de 2027');
		expect(preguntas[3]?.a).toContain('no son el inicio de clases');
		expect(preguntas[4]?.a).toContain('lunes 29 de marzo de 2027');
		expect(preguntas[5]?.a).toContain('Sí.');
		expect(preguntas[5]?.a).toContain('x.com/CGEMisiones');
		expect(preguntas[5]?.a).toContain('revistacodigos.com');
		expect(preguntas[5]?.a).toContain('href="/calendario-escolar-2027/corrientes/"');
		expect(preguntas.map((item) => item.a).join(' ')).not.toMatch(/15 de diciembre|acompañamiento/i);
		expect(textoSeccionInvierno(misiones, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(misiones, jurisdiccion, 2027)).toContain('8053/26');
		expect(keywordsMisiones(2027)).toEqual([
			'cuando empiezan las clases en misiones 2027',
			'calendario escolar 2027 misiones',
			'inicio de clases 2027 misiones',
			'vacaciones de invierno 2027 misiones',
			'resolución 821/26',
			'resolución cge 8053/26',
		]);
	});

	it('explica el calendario oficial 2027 de Salta por la Resolución 093/26', () => {
		const salta = provincias.find((provincia) => provincia.slug === 'salta')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.salta!;
		const intro = introProvincia(salta, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Salta 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('viernes 17 de diciembre');
		expect(intro).toContain('Resolución N.º 093/26');
		expect(intro).toContain('190 días efectivos');
		expect(intro).toContain('23 de agosto');
		expect(intro).not.toMatch(/vuelven los docentes|se presentan el/i);
		const preguntas = preguntasProvincia(salta, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[0]?.a).toContain('093/26');
		expect(preguntas[1]?.a).toContain('12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('23 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('viernes 17 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('190 días');
		expect(preguntas[3]?.a).toContain('lunes 8 de marzo de 2027');
		expect(preguntas[3]?.a).toContain('viernes 3 de diciembre de 2027');
		expect(preguntas[4]?.a).toContain('lunes 23 de agosto de 2027');
		expect(preguntas[4]?.a).toContain('viernes 9 de junio de 2028');
		expect(preguntas[4]?.a).toContain('lunes 27 de diciembre de 2027');
		expect(preguntas[4]?.a).toContain('viernes 7 de enero de 2028');
		expect(preguntas[5]?.a).toContain('190');
		expect(preguntas[5]?.a).toContain('570');
		expect(preguntas[5]?.a).toContain('760');
		expect(preguntas[5]?.a).toContain('900');
		expect(preguntas[6]?.a).toContain('No se informó');
		expect(preguntas[7]?.a).toContain('Sí.');
		expect(preguntas[7]?.a).toContain('salta.gob.ar');
		expect(preguntas[7]?.a).toContain('href="/calendario-escolar-2027/jujuy/"');
		expect(textoSeccionInvierno(salta, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(salta, jurisdiccion, 2027)).toContain('093/26');
		expect(keywordsSalta(2027)).toEqual([
			'cuando empiezan las clases en salta 2027',
			'calendario escolar 2027 salta',
			'inicio de clases 2027 salta',
			'vacaciones de invierno 2027 salta',
			'resolución 093/26',
		]);
	});

	it('explica el calendario oficial 2027 de Río Negro por la Resolución 6550/26', () => {
		const rioNegro = provincias.find((provincia) => provincia.slug === 'rio-negro')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones['rio-negro']!;
		const intro = introProvincia(rioNegro, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Río Negro 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('miércoles 15 de diciembre');
		expect(intro).toContain('Resolución N.º 6550/26');
		expect(intro).toContain('período RIE');
		expect(intro).toContain('16 de febrero');
		expect(intro).not.toMatch(/vuelven los docentes|se presentan el/i);
		const preguntas = preguntasProvincia(rioNegro, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('martes 16 de febrero de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[0]?.a).toContain('6550/26');
		expect(preguntas[1]?.a).toContain('12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('23 de julio de 2027');
		expect(preguntas[1]?.a).toContain('jueves 1 de julio de 2027');
		expect(preguntas[1]?.a).toContain('viernes 30 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('miércoles 15 de diciembre de 2027');
		expect(preguntas[3]?.a).toContain('martes 16 de febrero de 2027');
		expect(preguntas[3]?.a).toContain('Receso Invernal Extendido');
		expect(preguntas[4]?.a).toContain('No se informó');
		expect(preguntas[5]?.a).toContain('Sí.');
		expect(preguntas[5]?.a).toContain('educacion.rionegro.gov.ar');
		expect(preguntas[5]?.a).toContain('Territorios que habitamos');
		expect(preguntas[5]?.a).toContain('href="/calendario-escolar-2027/chubut/"');
		expect(textoSeccionInvierno(rioNegro, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(rioNegro, jurisdiccion, 2027)).toContain('6550/26');
		expect(textoSeccionInvierno(rioNegro, jurisdiccion, 2027)).toContain('1 al 30 de julio');
		expect(keywordsRioNegro(2027)).toEqual([
			'cuando empiezan las clases en rio negro 2027',
			'calendario escolar 2027 rio negro',
			'inicio de clases 2027 rio negro',
			'vacaciones de invierno 2027 rio negro',
			'resolución 6550/26',
		]);
	});

	it('explica el calendario oficial 2027 de Chaco por la Resolución 6188-26', () => {
		const chaco = provincias.find((provincia) => provincia.slug === 'chaco')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.chaco!;
		const intro = introProvincia(chaco, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Chaco 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('martes 2 de marzo');
		expect(intro).toContain('martes 9 de marzo');
		expect(intro).toContain('lunes 5 de abril');
		expect(intro).toContain('19 al 30 de julio');
		expect(intro).toContain('viernes 17 de diciembre');
		expect(intro).toContain('Resolución N.º 6188-26');
		expect(intro).not.toMatch(/todavía no publicó|no hay fecha de inicio/);
		const preguntas = preguntasProvincia(chaco, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('En Chaco el ciclo lectivo 2027 empieza el 1 de marzo en Primario (Inicial 2 de marzo, Secundario 9 de marzo, Superior 5 de abril), el receso de invierno es del 19 al 30 de julio y termina el 17 de diciembre, según la Resolución 6188-26');
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('lunes 19 de julio de 2027');
		expect(preguntas[1]?.a).toContain('viernes 30 de julio de 2027');
		expect(preguntas[1]?.a).toContain('6188-26');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('viernes 17 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('miércoles 22 de diciembre de 2027');
		expect(preguntas[3]?.a).toContain('martes 2 de marzo de 2027');
		expect(preguntas[3]?.a).toContain('martes 9 de marzo de 2027');
		expect(preguntas[3]?.a).toContain('lunes 5 de abril de 2027');
		expect(preguntas[4]?.a).toContain('lunes 22 de febrero de 2027');
		expect(preguntas[4]?.a).toContain('bibliotecarios');
		expect(preguntas[5]?.a).toContain('Sí.');
		expect(preguntas[5]?.a).toContain('Sofía Elizabeth Petcoff Naidenoff');
		expect(preguntas[5]?.a).toContain('dirdocumentacion.educacion.chaco.gob.ar');
		expect(preguntas[5]?.a).toContain('href="/calendario-escolar-2027/corrientes/"');
		expect(preguntas.some((item) => /todavía no (publicó|tiene fechas)|no hay fecha de inicio/i.test(item.a))).toBe(false);
		expect(textoSeccionInvierno(chaco, jurisdiccion, 2027)).toContain('19 al 30 de julio');
		expect(textoSeccionInvierno(chaco, jurisdiccion, 2027)).toContain('6188-26');
		expect(keywordsChaco(2027)).toEqual([
			'cuando empiezan las clases en chaco 2027',
			'calendario escolar 2027 chaco',
			'inicio de clases 2027 chaco',
			'vacaciones de invierno 2027 chaco',
			'resolución 6188-26',
		]);
	});

	it('explica el calendario oficial 2027 de Formosa por la Resolución 3963/26', () => {
		const formosa = provincias.find((provincia) => provincia.slug === 'formosa')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.formosa!;
		const intro = introProvincia(formosa, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Formosa 2027?');
		expect(intro).toContain('martes 2 de marzo');
		expect(intro).toContain('Inicial, Primario y Secundario');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('viernes 17 de diciembre');
		expect(intro).toContain('Resolución N.º 3963/26');
		expect(intro).toContain('lunes 15 de febrero');
		expect(intro).toContain('lunes 15 de marzo');
		expect(intro).not.toMatch(/todavía no publicó|no hay fecha de inicio/);
		const preguntas = preguntasProvincia(formosa, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('En Formosa el ciclo lectivo 2027 de Inicial, Primario y Secundario empieza el 2 de marzo, el receso de invierno es del 12 al 23 de julio y termina el 17 de diciembre, según la Resolución 3963/26');
		expect(preguntas[0]?.a).toContain('martes 2 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('lunes 12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('viernes 23 de julio de 2027');
		expect(preguntas[1]?.a).toContain('3963/26');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('viernes 17 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('sábado 4 de diciembre de 2027');
		expect(preguntas[3]?.a).toContain('lunes 15 de marzo de 2027');
		expect(preguntas[3]?.a).toContain('sábado 4 de diciembre de 2027');
		expect(preguntas[4]?.a).toContain('lunes 15 de febrero de 2027');
		expect(preguntas[4]?.a).toContain('listas de puntaje');
		expect(preguntas[4]?.a).toContain('viernes 1 de enero de 2027');
		expect(preguntas[4]?.a).toContain('domingo 14 de febrero de 2027');
		expect(preguntas[5]?.a).toContain('Sí.');
		expect(preguntas[5]?.a).toContain('instagram.com');
		expect(preguntas[5]?.a).toContain('NEA HOY');
		expect(preguntas[5]?.a).toContain('href="/calendario-escolar-2027/chaco/"');
		expect(preguntas.some((item) => /todavía no (publicó|tiene fechas)|no hay fecha de inicio/i.test(item.a))).toBe(false);
		expect(textoSeccionInvierno(formosa, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(formosa, jurisdiccion, 2027)).toContain('3963/26');
		expect(keywordsFormosa(2027)).toEqual([
			'cuando empiezan las clases en formosa 2027',
			'calendario escolar 2027 formosa',
			'inicio de clases 2027 formosa',
			'vacaciones de invierno 2027 formosa',
			'resolución 3963/26',
		]);
	});

	it('explica el calendario oficial 2027 de San Luis por el Decreto 16807/2026', () => {
		const sanLuis = provincias.find((provincia) => provincia.slug === 'san-luis')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones['san-luis']!;
		const intro = introProvincia(sanLuis, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en San Luis 2027?');
		expect(intro).toContain('miércoles 24 de febrero');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('viernes 17 de diciembre');
		expect(intro).toContain('Decreto N.º 16807/2026');
		expect(intro).toContain('17 de febrero');
		expect(intro).toContain('9 de julio queda fuera del receso');
		expect(intro).not.toContain('todavía no está publicado');
		const preguntas = preguntasProvincia(sanLuis, jurisdiccion, 2027);
		expect(preguntas[0]?.q).toBe('¿Cuándo empiezan las clases en San Luis 2027?');
		expect(preguntas[0]?.a).toContain('miércoles 24 de febrero de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[0]?.a).toContain('16807/2026');
		expect(preguntas[1]?.a).toContain('12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('23 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[1]?.a).toContain('9 de julio');
		expect(preguntas[1]?.a).toContain('26 de julio');
		expect(preguntas[2]?.a).toContain('viernes 17 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('18 de diciembre');
		expect(preguntas[3]?.a).toContain('miércoles 17 de febrero de 2027');
		expect(preguntas[4]?.a).toContain('Sí.');
		expect(preguntas[4]?.a).toContain('16.180');
		expect(preguntas[4]?.a).toContain('Decreto%20Calendario%202027.pdf');
		expect(preguntas[4]?.a).toContain('agenciasanluis.com');
		expect(preguntas[4]?.a).not.toContain('no quedó accesible');
		expect(preguntas[5]?.a).toContain('190');
		expect(preguntas[5]?.a).toContain('8 de marzo');
		expect(preguntas.at(-1)?.a).toContain('Decreto%20Calendario%202027.pdf');
		expect(preguntas.at(-1)?.a).toContain('Calendario%202027_100038.pdf');
		expect(preguntas.at(-1)?.a).toContain('agenciasanluis.com');
		expect(preguntas.at(-1)?.a).toContain('lavozdecuyo.com');
		expect(textoSeccionInvierno(sanLuis, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(sanLuis, jurisdiccion, 2027)).toContain('16807/2026');
		expect(textoSeccionInvierno(sanLuis, jurisdiccion, 2027)).toContain('9 de julio');
		expect(keywordsSanLuis(2027)).toEqual([
			'cuando empiezan las clases en san luis 2027',
			'calendario escolar 2027 san luis',
			'inicio de clases 2027 san luis',
			'vacaciones de invierno 2027 san luis',
			'ciclo lectivo 2027 san luis',
			'decreto 16807/2026',
		]);
	});

	it('explica el calendario oficial 2027 de Jujuy según el anexo CFE', () => {
		const jujuy = provincias.find((provincia) => provincia.slug === 'jujuy')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.jujuy!;
		const intro = introProvincia(jujuy, jurisdiccion, 2027);
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('19 al 30 de julio');
		expect(intro).toContain('viernes 17 de diciembre');
		expect(intro).toContain('anexo del CFE');
		expect(intro).toContain('Daniela Teseira');
		expect(intro).not.toContain('Todavía no hay resolución');
		const preguntas = preguntasProvincia(jujuy, jurisdiccion, 2027);
		expect(preguntas[0]?.q).toBe('¿Cuándo empiezan las clases en Jujuy 2027?');
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('19 de julio de 2027');
		expect(preguntas[1]?.a).toContain('30 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('17 de diciembre de 2027');
		expect(preguntas[3]?.a).toContain('15 de febrero de 2027');
		expect(preguntas[3]?.a).toContain('no es el inicio de clases');
		expect(preguntas.at(-1)?.a).toContain('Sí.');
		expect(preguntas.at(-1)?.a).toContain('RCFE_529-26.pdf');
		expect(textoSeccionInvierno(jujuy, jurisdiccion, 2027)).toContain('19 al 30 de julio');
		expect(textoSeccionInvierno(jujuy, jurisdiccion, 2027)).toContain('anexo del CFE');
		expect(keywordsJujuy(2027)).toContain('inicio de clases 2027 jujuy');
		expect(jurisdiccion.vueltaDocentes).toBeUndefined();
		expect(jurisdiccion.fuente).toBe('https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf');
	});

	it('explica el calendario oficial 2027 de La Pampa según el anexo CFE', () => {
		const laPampa = provincias.find((provincia) => provincia.slug === 'la-pampa')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones['la-pampa']!;
		const intro = introProvincia(laPampa, jurisdiccion, 2027);
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('todos los niveles');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('jueves 23 de diciembre');
		expect(intro).toContain('anexo del CFE');
		expect(intro).not.toContain('no hay resolución');
		const preguntas = preguntasProvincia(laPampa, jurisdiccion, 2027);
		expect(preguntas[0]?.q).toBe('¿Cuándo empiezan las clases en La Pampa 2027?');
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('23 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('23 de diciembre de 2027');
		expect(preguntas.at(-1)?.a).toContain('Sí.');
		expect(preguntas.at(-1)?.a).toContain('RCFE_529-26.pdf');
		expect(textoSeccionInvierno(laPampa, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(laPampa, jurisdiccion, 2027)).toContain('anexo del CFE');
		expect(keywordsLaPampa(2027)).toContain('inicio de clases 2027 la pampa');
		expect(jurisdiccion.vueltaDocentes).toBeUndefined();
	});

	it('explica el calendario oficial 2027 de San Juan según el anexo CFE', () => {
		const sanJuan = provincias.find((provincia) => provincia.slug === 'san-juan')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones['san-juan']!;
		const intro = introProvincia(sanJuan, jurisdiccion, 2027);
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('Inicial, Primaria y Especial');
		expect(intro).toContain('miércoles 3 de marzo');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('viernes 17 de diciembre');
		expect(intro).toContain('anexo del CFE');
		expect(intro).not.toContain('Figura como anunciada');
		const preguntas = preguntasProvincia(sanJuan, jurisdiccion, 2027);
		expect(preguntas[0]?.q).toBe('¿Cuándo empiezan las clases en San Juan 2027?');
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('miércoles 3 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('23 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('17 de diciembre de 2027');
		expect(preguntas[3]?.a).toContain('16 de febrero de 2027');
		expect(preguntas[3]?.a).toContain('no es el inicio de clases');
		expect(preguntas.at(-1)?.a).toContain('Sí.');
		expect(preguntas.at(-1)?.a).toContain('RCFE_529-26.pdf');
		expect(textoSeccionInvierno(sanJuan, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(sanJuan, jurisdiccion, 2027)).toContain('anexo del CFE');
		expect(keywordsSanJuan(2027)).toContain('inicio de clases 2027 san juan');
		expect(keywordsSanJuan(2027)).toContain('resolución 23745-me-2026');
		expect(jurisdiccion.vueltaDocentes).toBeUndefined();
		expect(jurisdiccion.inicioSecundario).toBe('2027-03-03');
	});

	it('explica el calendario oficial 2027 de La Rioja según la Resolución Ministerial Nº 2942', () => {
		const laRioja = provincias.find((provincia) => provincia.slug === 'la-rioja')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones['la-rioja']!;
		const intro = introProvincia(laRioja, jurisdiccion, 2027);
		expect(intro).toContain('martes 2 de marzo');
		expect(intro).toContain('Resolución Ministerial Nº 2942');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('viernes 3 de diciembre');
		expect(intro).toContain('15 de marzo');
		expect(intro).not.toContain('Pendiente de confirmación oficial');
		expect(intro).not.toContain('todavía no publicó el calendario');
		expect(intro).not.toMatch(/no hay fecha de inicio/i);
		const preguntas = preguntasProvincia(laRioja, jurisdiccion, 2027);
		expect(preguntas[0]?.q).toBe('¿Cuándo empiezan las clases en La Rioja 2027?');
		expect(preguntas[0]?.a).toContain('martes 2 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[0]?.a).toContain('Resolución Ministerial Nº 2942');
		expect(preguntas[0]?.a).toContain('lunes 15 de marzo de 2027');
		expect(preguntas[1]?.a).toContain('lunes 12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('viernes 23 de julio de 2027');
		expect(preguntas[1]?.a).toContain('lunes 26 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('viernes 3 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('viernes 17 de diciembre de 2027');
		expect(preguntas[3]?.a).toContain('lunes 1 de febrero de 2027');
		expect(preguntas[3]?.a).toContain('miércoles 10 de febrero de 2027');
		expect(preguntas[3]?.a).toContain('lunes 15 de febrero de 2027');
		expect(preguntas[3]?.a).toContain('no son el inicio de clases');
		expect(preguntas[4]?.a).toContain('viernes 2 de julio de 2027');
		expect(preguntas[4]?.a).toContain('viernes 26 de noviembre de 2027');
		expect(preguntas[4]?.a).toContain('viernes 17 de diciembre de 2027');
		expect(preguntas[4]?.a).not.toContain('21 de diciembre');
		expect(preguntas[5]?.a).toContain('Sí.');
		expect(preguntas[5]?.a).toContain('Resolución Ministerial Nº 2942');
		expect(preguntas.at(-1)?.a).toContain('agencianoticiaslarioja.com.ar');
		expect(preguntas.at(-1)?.a).toContain('nuevarioja.com.ar');
		expect(preguntas.at(-1)?.a).toContain('2942');
		expect(textoSeccionInvierno(laRioja, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(laRioja, jurisdiccion, 2027)).toContain('Resolución Ministerial Nº 2942');
		expect(textoSeccionInvierno(laRioja, jurisdiccion, 2027)).not.toContain('todavía no publicó una resolución');
		expect(keywordsLaRioja(2027)).toContain('inicio de clases 2027 la rioja');
		expect(keywordsLaRioja(2027)).toContain('calendario escolar 2027 la rioja');
		expect(keywordsLaRioja(2027)).toContain('resolución ministerial 2942');
		expect(jurisdiccion.vueltaDocentes).toBeUndefined();
		expect(preguntas.map((item) => item.a).join(' ')).not.toMatch(/no hay fecha de inicio|no hay fecha de invierno|no hay fecha de fin/i);
		expect(preguntas.map((item) => item.a).join(' ')).not.toContain('todavía no publicó el calendario');
		expect(preguntas.map((item) => item.a).join(' ')).not.toMatch(/anunciado y a confirmar/i);
	});

	it('explica el calendario oficial 2027 de Tucumán según el anexo CFE', () => {
		const tucuman = provincias.find((provincia) => provincia.slug === 'tucuman')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.tucuman!;
		const intro = introProvincia(tucuman, jurisdiccion, 2027);
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('Susana Montaldo');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('viernes 17 de diciembre');
		expect(intro).toContain('anexo del CFE');
		expect(intro).not.toContain('está a definir');
		const preguntas = preguntasProvincia(tucuman, jurisdiccion, 2027);
		expect(preguntas[0]?.q).toBe('¿Cuándo empiezan las clases en Tucumán 2027?');
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('12 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('17 de diciembre de 2027');
		expect(preguntas.at(-1)?.a).toContain('Sí.');
		expect(textoSeccionInvierno(tucuman, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(keywordsTucuman(2027)).toContain('inicio de clases 2027 tucuman');
	});

	it('explica el calendario oficial 2027 de Neuquén y Tierra del Fuego, y el anuncio parcial de Santiago del Estero', () => {
		const neuquen = provincias.find((provincia) => provincia.slug === 'neuquen')!;
		const tierra = provincias.find((provincia) => provincia.slug === 'tierra-del-fuego')!;
		const santiago = provincias.find((provincia) => provincia.slug === 'santiago-del-estero')!;
		const calendario = calendarioDe(2027);
		expect(introProvincia(neuquen, calendario.jurisdicciones.neuquen!, 2027)).toContain('jueves 25 de febrero');
		expect(introProvincia(neuquen, calendario.jurisdicciones.neuquen!, 2027)).toContain('miércoles 22 de diciembre');
		expect(preguntasProvincia(neuquen, calendario.jurisdicciones.neuquen!, 2027).at(-1)?.a).toContain('Sí.');
		expect(introProvincia(tierra, calendario.jurisdicciones['tierra-del-fuego']!, 2027)).toContain('12 al 30 de julio');
		expect(preguntasProvincia(tierra, calendario.jurisdicciones['tierra-del-fuego']!, 2027)[1]?.a).toContain('30 de julio de 2027');
		expect(introProvincia(santiago, calendario.jurisdicciones['santiago-del-estero']!, 2027)).toContain('17/12/2007');
		expect(preguntasProvincia(santiago, calendario.jurisdicciones['santiago-del-estero']!, 2027)[2]?.a).toContain('a confirmar');
		expect(preguntasProvincia(santiago, calendario.jurisdicciones['santiago-del-estero']!, 2027).at(-1)?.a).toContain('Todavía no');
	});

	it('explica el calendario oficial 2027 de Mendoza por la Resolución 7715-DGE', () => {
		const mendoza = provincias.find((provincia) => provincia.slug === 'mendoza')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.mendoza!;
		const intro = introProvincia(mendoza, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Mendoza 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('5 al 16 de julio');
		expect(intro).toContain('17 de diciembre');
		expect(intro).toContain('Resolución 7715-DGE');
		expect(intro).toContain('Dirección General de Escuelas');
		expect(intro).not.toContain('anunciado');
		expect(intro).not.toContain('todavía no hay resolución');
		const hitos = hitosMendoza(jurisdiccion);
		expect(hitos.map((fila) => fila.hito)).toEqual([
			'Presentación de lineamientos y de directivos',
			'Jornadas institucionales de inicio',
			'Intensificación de febrero (primario y secundario)',
			'Inicio de clases (Inicial, Primario, Secundario, Especial, Integral y Jóvenes y Adultos)',
			'Inicio del Nivel Superior',
			'Fin del primer cuatrimestre (Nivel Superior)',
			'Receso de invierno',
			'Inicio del segundo cuatrimestre (Nivel Superior)',
			'Fin del cursado regular (Nivel Superior)',
			'Cierre de trayectorias acreditadas',
			'Intensificación de saberes',
			'Fin formal del ciclo lectivo',
			'Jornadas de culminación',
			'Fin de actividades de docentes y equipos de gestión',
			'Cierre de supervisores',
			'Días de clase',
			'Horas mínimas',
		]);
		expect(hitos.find((fila) => fila.hito.startsWith('Inicio de clases'))).toMatchObject({ fecha: 'lunes 1 de marzo de 2027', estado: 'Oficial' });
		expect(hitos.find((fila) => fila.hito === 'Inicio del Nivel Superior')?.fecha).toContain('22');
		expect(hitos.find((fila) => fila.hito === 'Fin del primer cuatrimestre (Nivel Superior)')?.fecha).toContain('2 de julio');
		expect(hitos.find((fila) => fila.hito === 'Inicio del segundo cuatrimestre (Nivel Superior)')?.fecha).toContain('9 de agosto');
		expect(hitos.find((fila) => fila.hito === 'Fin del cursado regular (Nivel Superior)')?.fecha).toContain('19 de noviembre');
		expect(hitos.find((fila) => fila.hito === 'Receso de invierno')?.fecha).toBe('del 5 al 16 de julio de 2027');
		expect(hitos.find((fila) => fila.hito === 'Cierre de trayectorias acreditadas')).toMatchObject({ fecha: 'viernes 3 de diciembre de 2027', estado: 'Oficial' });
		expect(hitos.find((fila) => fila.hito === 'Intensificación de febrero (primario y secundario)')).toMatchObject({
			fecha: 'desde el lunes 15 de febrero de 2027',
			estado: '261 Noticias',
		});
		expect(hitos.find((fila) => fila.hito === 'Presentación de lineamientos y de directivos')).toMatchObject({
			fecha: 'miércoles 10 de febrero de 2027',
			estado: '261 Noticias',
		});
		expect(hitos.find((fila) => fila.hito === 'Regreso de los docentes')).toBeUndefined();
		expect(hitos.filter((fila) => fila.estado === 'Oficial').length).toBeGreaterThan(0);
		const preguntas = preguntasProvincia(mendoza, jurisdiccion, 2027);
		expect(preguntas.map((item) => item.q)).toEqual([
			'¿Cuándo empiezan las clases en Mendoza 2027?',
			'¿Cuándo es el receso invernal 2027 en Mendoza?',
			'¿Cuándo terminan las clases en Mendoza 2027?',
			'¿Cuántos días de clase tiene el ciclo lectivo 2027 en Mendoza?',
			'¿Cuándo empieza el nivel superior en Mendoza 2027?',
			'¿El 10 de febrero de 2027 empiezan las clases de los docentes en Mendoza?',
		]);
		expect(preguntas[0]?.a).toContain('lunes 1 de marzo de 2027');
		expect(preguntas[0]?.a).toContain('Resolución 7715-DGE');
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[0]?.a).not.toContain('todavía no hay resolución');
		expect(preguntas[1]?.a).toContain('5 de julio de 2027');
		expect(preguntas[1]?.a).toContain('16 de julio de 2027');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('viernes 3 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('viernes 17 de diciembre de 2027');
		expect(preguntas[3]?.a).toContain('190');
		expect(preguntas[3]?.a).toContain('570');
		expect(preguntas[3]?.a).toContain('760');
		expect(preguntas[3]?.a).toContain('900');
		expect(preguntas[4]?.a).toContain('lunes 22 de marzo de 2027');
		expect(preguntas[4]?.a).toContain('2 de julio de 2027');
		expect(preguntas[4]?.a).toContain('9 de agosto de 2027');
		expect(preguntas[4]?.a).toContain('19 de noviembre de 2027');
		expect(preguntas[5]?.a).toContain('No.');
		expect(preguntas[5]?.a).toContain('no es el inicio de clases de los docentes');
		expect(preguntas[5]?.a).toContain('261noticias.com');
		expect(preguntas[5]?.a).toContain('15 de febrero');
		expect(preguntas.map((item) => item.a).join(' ')).not.toMatch(/todavía no hay resolución/i);
		expect(textoSeccionInvierno(mendoza, jurisdiccion, 2027)).toContain('5 al 16 de julio');
		expect(textoSeccionInvierno(mendoza, jurisdiccion, 2027)).toContain('Resolución 7715-DGE');
		expect(textoSeccionInvierno(mendoza, jurisdiccion, 2027)).not.toContain('todavía no hay resolución');
		expect(keywordsMendoza(2027)).toEqual([
			'cuando empiezan las clases en mendoza 2027',
			'calendario escolar 2027 mendoza',
			'inicio de clases 2027 mendoza',
			'receso invernal 2027 mendoza',
			'ciclo lectivo 2027 mendoza',
			'resolución 7715-dge',
		]);
	});

	it('explica el calendario oficial 2027 de Catamarca publicado en el Portal del Gobierno', () => {
		const catamarca = provincias.find((provincia) => provincia.slug === 'catamarca')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.catamarca!;
		const intro = introProvincia(catamarca, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Catamarca 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('17 de diciembre');
		expect(intro).toContain('RES-2026-34-E-CAT-SGE#MET');
		expect(intro).toContain('18 de enero');
		expect(intro).not.toContain('todavía no publicó');
		const preguntas = preguntasProvincia(catamarca, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[0]?.a).toContain('Portal del Gobierno de Catamarca');
		expect(preguntas[0]?.a).toContain('2 de diciembre de 2026');
		expect(preguntas[0]?.a).not.toMatch(/atribuye la prensa/i);
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[1]?.a).toContain('31 de mayo');
		expect(preguntas[3]?.a).toContain('11 de febrero');
		expect(preguntas[3]?.a).toContain('10 de febrero');
		expect(preguntas[3]?.a).toContain('no es la vuelta de los docentes');
		expect(preguntas[3]?.a).toContain('12 de febrero');
		expect(preguntas[4]?.a).toContain('18 de enero');
		expect(preguntas[5]?.a).toContain('Boletín Oficial');
		expect(preguntas[5]?.a).toContain('Portal del Gobierno de Catamarca');
		expect(preguntas[5]?.a).toContain('El Ancasti');
		expect(preguntas[5]?.a).toContain('respaldo de prensa');
		expect(preguntas[5]?.a).not.toMatch(/según El Ancasti, Extra Catamarca y La Unión Digital, que el 3 de diciembre/);
		expect(textoSeccionInvierno(catamarca, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(catamarca, jurisdiccion, 2027)).toContain('31 de mayo');
		expect(textoSeccionInvierno(catamarca, jurisdiccion, 2027)).not.toMatch(/^Las vacaciones de invierno 2027 en Catamarca son del 31 de mayo/);
		expect(keywordsCatamarca(2027)).toContain('resolución res-2026-34');
	});

	it('explica el calendario oficial 2027 de Chubut por la Resolución ME 755/26', () => {
		const chubut = provincias.find((provincia) => provincia.slug === 'chubut')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones.chubut!;
		const intro = introProvincia(chubut, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Chubut 2027?');
		expect(intro).toContain('lunes 22 de febrero');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('17 de diciembre');
		expect(intro).toContain('Resolución ME N.º 755/26');
		expect(intro).toContain('186');
		expect(intro).toContain('25 de enero');
		expect(intro).not.toContain('todavía no publicó');
		const preguntas = preguntasProvincia(chubut, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[1]?.a).toContain('14 de junio');
		expect(preguntas[3]?.a).toContain('17 de febrero');
		expect(preguntas[3]?.a).toContain('10 de febrero');
		expect(preguntas[3]?.a).toContain('no es la vuelta de los docentes');
		expect(preguntas[4]?.a).toContain('25 de enero');
		expect(preguntas[5]?.a).toContain('186');
		expect(textoSeccionInvierno(chubut, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(chubut, jurisdiccion, 2027)).toContain('14 de junio');
		expect(textoSeccionInvierno(chubut, jurisdiccion, 2027)).not.toMatch(/^Las vacaciones de invierno 2027 en Chubut son del 14 de junio/);
		expect(keywordsChubut(2027)).toContain('resolución 755/26');
	});

	it('explica el calendario oficial 2027 de Santa Cruz por el Acuerdo CPE 262/26', () => {
		const santaCruz = provincias.find((provincia) => provincia.slug === 'santa-cruz')!;
		const jurisdiccion = calendarioDe(2027).jurisdicciones['santa-cruz']!;
		const intro = introProvincia(santaCruz, jurisdiccion, 2027);
		const palabras = contarPalabras(intro);
		expect(palabras).toBeGreaterThanOrEqual(40);
		expect(palabras).toBeLessThanOrEqual(60);
		expect(intro).toContain('¿Cuándo empiezan las clases en Santa Cruz 2027?');
		expect(intro).toContain('lunes 1 de marzo');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('17 de diciembre');
		expect(intro).toContain('Acuerdo CPE N.º 262/26');
		expect(intro).toContain('10 de febrero');
		expect(intro).not.toContain('El Chaltén');
		const preguntas = preguntasProvincia(santaCruz, jurisdiccion, 2027);
		expect(preguntas[0]?.a).toContain('href="/calendario-escolar-2027/"');
		expect(preguntas[1]?.a).toContain('12 de julio');
		expect(preguntas[1]?.a).toContain('El Chaltén');
		expect(preguntas[1]?.a).toContain('href="/vacaciones-de-invierno-2027/"');
		expect(preguntas[2]?.a).toContain('17 de diciembre de 2027');
		expect(preguntas[2]?.a).toContain('14 de diciembre');
		expect(preguntas[3]?.a).toContain('10 de febrero');
		expect(preguntas[4]?.a).toContain('3 de febrero');
		expect(preguntas[4]?.a).toContain('2 de agosto');
		expect(preguntas[5]?.a).toContain('262/26');
		expect(preguntas[5]?.a).toContain('190');
		expect(preguntas[5]?.a).toContain('AC%20262_26.pdf');
		expect(textoSeccionInvierno(santaCruz, jurisdiccion, 2027)).toContain('12 al 23 de julio');
		expect(textoSeccionInvierno(santaCruz, jurisdiccion, 2027)).toContain('El Chaltén');
		expect(keywordsSantaCruz(2027)).toContain('acuerdo cpe 262/26');
	});
});

describe('vacaciones de invierno 2027', () => {
	it('lista las 24 jurisdicciones y marca CABA oficial del 19 al 30 de julio', () => {
		const calendario = calendarioDe(2027);
		expect(calendario.cfeInvierno).toBeNull();
		const regiones = filasVacacionesInvierno(calendario);
		const filas = regiones.flatMap((region) => region.filas);
		expect(filas).toHaveLength(24);
		expect(new Set(filas.map((fila) => fila.provincia.slug)).size).toBe(24);
		const caba = filas.find((fila) => fila.provincia.slug === 'caba');
		expect(caba).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '19 al 30 de julio',
			href: '/calendario-escolar-2027/caba/#invierno',
		});
		const cordoba = filas.find((fila) => fila.provincia.slug === 'cordoba');
		expect(cordoba).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/cordoba/#invierno',
		});
		expect(filas.filter((fila) => fila.oficial)).toHaveLength(23);
		const laPampa = filas.find((fila) => fila.provincia.slug === 'la-pampa');
		expect(laPampa).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/la-pampa/#invierno',
		});
		const sanJuan = filas.find((fila) => fila.provincia.slug === 'san-juan');
		expect(sanJuan).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/san-juan/#invierno',
		});
		const laRioja = filas.find((fila) => fila.provincia.slug === 'la-rioja');
		expect(laRioja).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/la-rioja/#invierno',
		});
		const jujuy = filas.find((fila) => fila.provincia.slug === 'jujuy');
		expect(jujuy).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '19 al 30 de julio',
			href: '/calendario-escolar-2027/jujuy/#invierno',
		});
		const buenosAiresInvierno = filas.find((fila) => fila.provincia.slug === 'buenos-aires');
		expect(buenosAiresInvierno).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '19 al 30 de julio',
		});
		const tierraInvierno = filas.find((fila) => fila.provincia.slug === 'tierra-del-fuego');
		expect(tierraInvierno).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 30 de julio',
		});
		const santiagoInvierno = filas.find((fila) => fila.provincia.slug === 'santiago-del-estero');
		expect(santiagoInvierno).toMatchObject({
			oficial: false,
			estado: 'Previsto',
			receso: '19 al 30 de julio',
		});
		const catamarca = filas.find((fila) => fila.provincia.slug === 'catamarca');
		expect(catamarca).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/catamarca/#invierno',
		});
		const chubut = filas.find((fila) => fila.provincia.slug === 'chubut');
		expect(chubut).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/chubut/#invierno',
		});
		const santaCruz = filas.find((fila) => fila.provincia.slug === 'santa-cruz');
		expect(santaCruz).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/santa-cruz/#invierno',
		});
		const santaFe = filas.find((fila) => fila.provincia.slug === 'santa-fe');
		expect(santaFe).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/santa-fe/#invierno',
		});
		const corrientes = filas.find((fila) => fila.provincia.slug === 'corrientes');
		expect(corrientes).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/corrientes/#invierno',
		});
		const entreRios = filas.find((fila) => fila.provincia.slug === 'entre-rios');
		expect(entreRios).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/entre-rios/#invierno',
		});
		const mendoza = filas.find((fila) => fila.provincia.slug === 'mendoza');
		expect(mendoza).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '5 al 16 de julio',
		});
		const salta = filas.find((fila) => fila.provincia.slug === 'salta');
		expect(salta).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/salta/#invierno',
		});
		const rioNegro = filas.find((fila) => fila.provincia.slug === 'rio-negro');
		expect(rioNegro).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/rio-negro/#invierno',
		});
		const chaco = filas.find((fila) => fila.provincia.slug === 'chaco');
		expect(chaco).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '19 al 30 de julio',
			href: '/calendario-escolar-2027/chaco/#invierno',
		});
		const formosaInvierno = filas.find((fila) => fila.provincia.slug === 'formosa');
		expect(formosaInvierno).toMatchObject({
			oficial: true,
			estado: 'Oficial',
			receso: '12 al 23 de julio',
			href: '/calendario-escolar-2027/formosa/#invierno',
		});
		expect(filas.filter((fila) => !fila.oficial && fila.estado !== 'Previsto').every((fila) => fila.receso === 'A confirmar' && fila.estado === 'A confirmar')).toBe(true);
		const centro = regiones.find((region) => region.id === 'centro')!;
		expect(centro.filas[0]?.provincia.slug).toBe('buenos-aires');
		expect(centro.filas[1]?.provincia.slug).toBe('caba');
		expect(centro.filas[2]?.provincia.slug).toBe('cordoba');
		const intro = introVacacionesInvierno(calendario);
		expect(intro).toContain('Ciudad de Buenos Aires');
		expect(intro).toContain('19 al 30 de julio');
		expect(intro).toContain('Córdoba');
		expect(intro).toContain('12 al 23 de julio');
		expect(intro).toContain('Mendoza confirmó su receso del 5 al 16 de julio');
		expect(intro).toContain('Catamarca confirmó su receso del 12 al 23 de julio');
		expect(intro).toContain('Chubut confirmó su receso del 12 al 23 de julio');
		expect(intro).toContain('Santa Cruz confirmó su receso del 12 al 23 de julio');
		expect(intro).not.toContain('Mendoza tiene previsto');
		expect(intro).not.toMatch(/un solo turno|turno único nacional/);
		expect(intro).toContain('Corrientes confirmó su receso del 12 al 23 de julio');
		expect(intro).toContain('Entre Ríos confirmó su receso del 12 al 23 de julio');
		expect(intro).not.toMatch(/Corrientes tiene previsto/);
		expect(intro).toContain('San Luis confirmó su receso del 12 al 23 de julio');
		expect(intro).toContain('Misiones confirmó su receso del 12 al 23 de julio');
		expect(intro).not.toMatch(/Misiones tiene previsto/);
		expect(intro).toContain('Salta confirmó su receso del 12 al 23 de julio');
		expect(intro).not.toMatch(/Salta tiene previsto/);
		expect(intro).toContain('Río Negro confirmó su receso del 12 al 23 de julio');
		expect(intro).not.toMatch(/Río Negro tiene previsto/);
		expect(intro).toContain('Santa Fe confirmó su receso del 12 al 23 de julio');
		expect(intro).toContain('Chaco confirmó su receso del 19 al 30 de julio');
		expect(intro).toContain('Formosa confirmó su receso del 12 al 23 de julio');
		expect(intro).not.toMatch(/Santa Fe tiene previsto/);
		expect(intro).not.toMatch(/San Luis tiene previsto/);
		expect(intro).toContain('Jujuy confirmó su receso del 19 al 30 de julio');
		expect(intro).toContain('San Juan confirmó su receso del 12 al 23 de julio');
		expect(intro).toContain('Buenos Aires confirmó su receso del 19 al 30 de julio');
		expect(intro).toContain('Tierra del Fuego confirmó su receso del 12 al 30 de julio');
		expect(intro).toContain('La Rioja confirmó su receso del 12 al 23 de julio');
		expect(intro).toContain('Santiago del Estero tiene previsto el receso del 19 al 30 de julio');
		expect(intro).not.toMatch(/La Rioja tiene previsto/);
		expect(intro).not.toMatch(/Santiago del Estero confirmó/);
		expect(intro).not.toContain('0 jurisdicciones');
		expect(intro).not.toContain('todavía no publicaron el calendario');
		const preguntas = preguntasVacacionesInvierno(calendario);
		expect(preguntas.map((item) => item.q)).toEqual([
			'¿Cuándo son las vacaciones de invierno 2027?',
			'¿Cuándo son las vacaciones de invierno 2027 en Buenos Aires?',
			'¿Cuándo son las vacaciones de invierno 2027 en CABA?',
			'¿Cuándo son las vacaciones de invierno 2027 en Córdoba?',
			'¿Cuándo son las vacaciones de invierno 2027 en Mendoza?',
			'¿Cuándo son las vacaciones de invierno 2027 en Santa Fe?',
			'¿Cuándo son las vacaciones de invierno 2027 en San Luis?',
			'¿Cuándo son las vacaciones de invierno 2027 en Catamarca?',
			'¿Cuándo son las vacaciones de invierno 2027 en Chubut?',
			'¿Cuándo son las vacaciones de invierno 2027 en Santa Cruz?',
			'¿Cuándo son las vacaciones de invierno 2027 en Entre Ríos?',
			'¿Cuándo son las vacaciones de invierno 2027 en Corrientes?',
			'¿Cuándo son las vacaciones de invierno 2027 en Misiones?',
			'¿Cuándo son las vacaciones de invierno 2027 en Salta?',
			'¿Cuándo son las vacaciones de invierno 2027 en Río Negro?',
			'¿Cuándo son las vacaciones de invierno 2027 en Chaco?',
			'¿Cuándo son las vacaciones de invierno 2027 en Formosa?',
			'¿Cuándo son las vacaciones de invierno 2027 en Jujuy?',
			'¿Cuándo son las vacaciones de invierno 2027 en La Pampa?',
			'¿Cuándo son las vacaciones de invierno 2027 en San Juan?',
			'¿Cuándo son las vacaciones de invierno 2027 en La Rioja?',
			'¿Cuándo son las vacaciones de invierno 2027 en Tucumán?',
			'¿Cuándo son las vacaciones de invierno 2027 en Neuquén?',
			'¿Cuándo son las vacaciones de invierno 2027 en Tierra del Fuego?',
			'¿Cuándo son las vacaciones de invierno 2027 en Santiago del Estero?',
			'¿Cuánto duran las vacaciones de invierno?',
			'¿Qué provincias ya confirmaron las vacaciones de invierno 2027?',
		]);
		expect(preguntas.find((item) => item.q.includes('Santa Fe'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Santa Fe'))?.a).toContain('11 de diciembre de 2026');
		expect(preguntas.find((item) => item.q.includes('Santa Fe'))?.a).toContain('No se publicó número de resolución');
		expect(preguntas.find((item) => item.q.includes('Santa Fe'))?.a).not.toContain('previsto');
		expect(preguntas.find((item) => item.q.includes('San Luis'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('San Luis'))?.a).toContain('16807/2026');
		expect(preguntas.find((item) => item.q.includes('San Luis'))?.a).toContain('9 de julio');
		expect(preguntas.find((item) => item.q.includes('San Luis'))?.a).toContain('26 de julio');
		expect(preguntas.find((item) => item.q.includes('San Luis'))?.a).not.toContain('todavía no está publicado');
		expect(preguntas.find((item) => item.q.includes('CABA'))?.a).toContain('19 al 30 de julio');
		expect(preguntas.find((item) => item.q.includes('Córdoba'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Córdoba'))?.a).toContain('lunes 26 de julio');
		expect(preguntas.find((item) => item.q.includes('Córdoba'))?.a).not.toMatch(/a confirmar/i);
		expect(preguntas.find((item) => item.q.includes('Mendoza'))?.a).toContain('5 al 16 de julio');
		expect(preguntas.find((item) => item.q.includes('Mendoza'))?.a).toContain('la DGE');
		expect(preguntas.find((item) => item.q.includes('Mendoza'))?.a).not.toMatch(/previsto|anunciado/i);
		expect(preguntas.find((item) => item.q.includes('Catamarca'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Catamarca'))?.a).toContain('31 de mayo');
		expect(preguntas.find((item) => item.q.includes('Catamarca'))?.a).toContain('RES-2026-34');
		expect(preguntas.find((item) => item.q.includes('Chubut'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Chubut'))?.a).toContain('14 de junio');
		expect(preguntas.find((item) => item.q.includes('Chubut'))?.a).toContain('755/26');
		expect(preguntas.find((item) => item.q.includes('Santa Cruz'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Santa Cruz'))?.a).toContain('El Chaltén');
		expect(preguntas.find((item) => item.q.includes('Santa Cruz'))?.a).toContain('262/26');
		expect(preguntas.find((item) => item.q.includes('Entre Ríos'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Entre Ríos'))?.a).toContain('2242');
		expect(preguntas.find((item) => item.q.includes('Corrientes'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Corrientes'))?.a).toContain('EFA');
		expect(preguntas.find((item) => item.q.includes('Corrientes'))?.a).toContain('4379/26');
		expect(preguntas.find((item) => item.q.includes('Misiones'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Misiones'))?.a).toContain('821/26');
		expect(preguntas.find((item) => item.q.includes('Misiones'))?.a).toContain('8053/26');
		expect(preguntas.find((item) => item.q.includes('Misiones'))?.a).not.toContain('todavía no está publicado');
		expect(preguntas.find((item) => item.q.includes('Salta'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Salta'))?.a).toContain('093/26');
		expect(preguntas.find((item) => item.q.includes('Salta'))?.a).not.toContain('todavía no está publicado');
		expect(preguntas.find((item) => item.q.includes('Río Negro'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Río Negro'))?.a).toContain('6550/26');
		expect(preguntas.find((item) => item.q.includes('Río Negro'))?.a).toContain('1 al 30 de julio');
		expect(preguntas.find((item) => item.q.includes('Río Negro'))?.a).not.toContain('todavía no está publicado');
		expect(preguntas.find((item) => item.q.includes('Chaco'))?.a).toContain('19 al 30 de julio');
		expect(preguntas.find((item) => item.q.includes('Chaco'))?.a).toContain('6188-26');
		expect(preguntas.find((item) => item.q.includes('Chaco'))?.a).not.toContain('todavía no está publicado');
		expect(preguntas.find((item) => item.q.includes('Formosa'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('Formosa'))?.a).toContain('3963/26');
		expect(preguntas.find((item) => item.q.includes('Formosa'))?.a).not.toContain('todavía no está publicado');
		expect(preguntas.find((item) => item.q.includes('Jujuy'))?.a).toContain('19 al 30 de julio');
		expect(preguntas.find((item) => item.q.includes('Jujuy'))?.a).toContain('anexo del CFE');
		expect(preguntas.find((item) => item.q.includes('Jujuy'))?.a).not.toContain('todavía no hay resolución');
		expect(preguntas.find((item) => item.q.includes('La Pampa'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('La Pampa'))?.a).toContain('anexo del CFE');
		expect(preguntas.find((item) => item.q.includes('La Pampa'))?.a).not.toContain('todavía no hay resolución');
		expect(preguntas.find((item) => item.q.includes('San Juan'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('San Juan'))?.a).toContain('anexo del CFE');
		expect(preguntas.find((item) => item.q.includes('San Juan'))?.a).not.toContain('todavía no la publicó');
		expect(preguntas.find((item) => item.q.includes('Buenos Aires'))?.a).toContain('19 al 30 de julio');
		expect(preguntas.find((item) => item.q.includes('Tierra del Fuego'))?.a).toContain('12 al 30 de julio');
		expect(preguntas.find((item) => item.q.includes('Santiago del Estero'))?.a).toContain('previsto del 19 al 30 de julio');
		expect(preguntas.find((item) => item.q.includes('La Rioja'))?.a).toContain('12 al 23 de julio');
		expect(preguntas.find((item) => item.q.includes('La Rioja'))?.a).toContain('Resolución Ministerial Nº 2942');
		expect(preguntas.find((item) => item.q.includes('La Rioja'))?.a).toContain('26 de julio');
		expect(preguntas.find((item) => item.q.includes('La Rioja'))?.a).not.toContain('previsto');
		expect(preguntas.find((item) => item.q.includes('La Rioja'))?.a).not.toContain('todavía no publicó una resolución');
		expect(preguntas[0]?.a).toContain('Santiago del Estero tiene previsto el receso del 19 al 30 de julio');
		expect(preguntas[0]?.a).not.toContain('En el resto de las provincias el receso sigue a confirmar');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Catamarca');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('CABA');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Chubut');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Córdoba');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Mendoza');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Santa Cruz');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Entre Ríos');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Corrientes');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('San Luis');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Misiones');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Salta');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Río Negro');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Santa Fe');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Chaco');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Formosa');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Buenos Aires');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Jujuy');
		expect(preguntas.find((item) => item.q.includes('confirmaron'))?.a).toContain('Tierra del Fuego');
	});
});
