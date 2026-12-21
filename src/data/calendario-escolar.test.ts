import { describe, expect, it } from 'vitest';
import { provincias } from './provincias';
import { calendarioVigente, erroresCalendario, vecinasDe } from './calendario-escolar';

describe('calendario escolar', () => {
	it('carga 2027 con veintitrés calendarios oficiales y el resto a confirmar, sin fechas inventadas', () => {
		expect(calendarioVigente.anio).toBe(2027);
		expect(calendarioVigente.actualizado).toBe('2026-12-21');
		expect(calendarioVigente.cfeInvierno).toBeNull();
		expect(Object.keys(calendarioVigente.jurisdicciones)).toHaveLength(24);
		expect(calendarioVigente.jurisdicciones.caba).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-19', hasta: '2027-07-30' },
			fin: '2027-12-17',
			fuente: 'https://buenosaires.gob.ar/noticias/ciclo-lectivo-2027-las-clases-en-la-ciudad-comenzaran-el-1-de-marzo-y-terminaran-el-17-de',
			inicioSecundario: '2027-03-03',
			vueltaDocentes: '2027-02-10',
			actualizado: '2026-10-30',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones.cordoba).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/11/1_Secc_201126.pdf',
			notas:
				'Docentes y directivos se reincorporan el 15/2; Formación Situada 16–18/2; exámenes previos y libres 22–24/2; ambientación 25–26/2; fin de la primera etapa 8/7; mínimo 190 días de clases.',
			vueltaDocentes: '2027-02-15',
			actualizado: '2026-11-20',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones['santa-fe']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://www.santafe.gov.ar/noticias/noticia/288168/',
			actualizado: '2026-12-12',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones['santa-fe']?.notas).toContain('José Goity');
		expect(calendarioVigente.jurisdicciones['santa-fe']?.notas).toContain('11/12/2026');
		expect(calendarioVigente.jurisdicciones['santa-fe']?.notas).toContain('190');
		expect(calendarioVigente.jurisdicciones['santa-fe']?.notas).toContain('EEMPA');
		expect(calendarioVigente.jurisdicciones['santa-fe']?.notas).toContain('8/3');
		expect(calendarioVigente.jurisdicciones['santa-fe']?.notas).toContain('10/12');
		expect(calendarioVigente.jurisdicciones['santa-fe']?.notas).toContain('22/3');
		expect(calendarioVigente.jurisdicciones['santa-fe']?.notas).toContain('No se publicó fecha de regreso de docentes ni número de resolución');
		expect(calendarioVigente.jurisdicciones['santa-fe']?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['santa-fe']?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.mendoza).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-05', hasta: '2027-07-16' },
			fin: '2027-12-17',
			fuente: 'https://recursos.mendoza.edu.ar/resolucion-7715-dge-fechas-basicas-que-regiran-el-calendario-escolar-2027/',
			actualizado: '2026-12-01',
		});
		expect(calendarioVigente.jurisdicciones.mendoza?.notas).toContain('190');
		expect(calendarioVigente.jurisdicciones.mendoza?.notas).toContain('7715');
		expect(calendarioVigente.jurisdicciones.mendoza?.notas).toContain('570');
		expect(calendarioVigente.jurisdicciones.mendoza?.notas).toContain('no es el inicio de clases de los docentes');
		expect(calendarioVigente.jurisdicciones.mendoza?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.mendoza?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.corrientes).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://superior.mec.gob.ar/documento/02-documentos/subidos/Calendario-2027.pdf',
			vueltaDocentes: '2027-02-12',
			actualizado: '2026-12-04',
		});
		expect(calendarioVigente.jurisdicciones.corrientes?.notas).toContain('4379/26');
		expect(calendarioVigente.jurisdicciones.corrientes?.notas).toContain('10/2');
		expect(calendarioVigente.jurisdicciones.corrientes?.notas).toContain('12/2');
		expect(calendarioVigente.jurisdicciones.corrientes?.notas).toContain('10/12');
		expect(calendarioVigente.jurisdicciones.corrientes?.notas).toContain('EFA');
		expect(calendarioVigente.jurisdicciones.corrientes?.notas).toContain('29/3');
		expect(calendarioVigente.jurisdicciones.corrientes?.notas).toContain('27/11');
		expect(calendarioVigente.jurisdicciones.corrientes?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['entre-rios']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-22',
			fuente: 'https://cge.entrerios.gov.ar/2026/12/el-cge-oficializo-el-calendario-escolar-2027-para-entre-rios/',
			vueltaDocentes: '2027-02-11',
			actualizado: '2026-12-04',
		});
		expect(calendarioVigente.jurisdicciones['entre-rios']?.notas).toContain('2242');
		expect(calendarioVigente.jurisdicciones['entre-rios']?.notas).toContain('16/2');
		expect(calendarioVigente.jurisdicciones['entre-rios']?.notas).toContain('22/12');
		expect(calendarioVigente.jurisdicciones['entre-rios']?.notas).toContain('7/12');
		expect(calendarioVigente.jurisdicciones['entre-rios']?.notas).toContain('26/11');
		expect(calendarioVigente.jurisdicciones['entre-rios']?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.catamarca).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://portal.catamarca.gob.ar/noticias/catamarca-establecio-el-calendario-escolar-2027-las-clases-comenzaran-el-1-de-marzo',
			vueltaDocentes: '2027-02-11',
			actualizado: '2026-12-08',
		});
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('Portal del Gobierno de Catamarca');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('2/12/2026');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('RES-2026-34-E-CAT-SGE#MET');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('10/2');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('12/2');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('18/1');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('31/5');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('elancasti.com.ar');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('extracatamarca.com');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).toContain('launion.digital');
		expect(calendarioVigente.jurisdicciones.catamarca?.notas).not.toMatch(/citada por la prensa/i);
		expect(calendarioVigente.jurisdicciones.catamarca?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.chubut).toMatchObject({
			estado: 'oficial',
			inicio: '2027-02-22',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://chubut.edu.ar/chubut-aprobo-el-calendario-escolar-2027-las-clases-comenzaran-el-22-de-febrero/',
			vueltaDocentes: '2027-02-17',
			actualizado: '2026-12-02',
		});
		expect(calendarioVigente.jurisdicciones.chubut?.notas).toContain('755/26');
		expect(calendarioVigente.jurisdicciones.chubut?.notas).toContain('186');
		expect(calendarioVigente.jurisdicciones.chubut?.notas).toContain('25/1');
		expect(calendarioVigente.jurisdicciones.chubut?.notas).toContain('10/2');
		expect(calendarioVigente.jurisdicciones['santa-cruz']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://noticias.santacruz.gob.ar/organismos/educacion/el-consejo-provincial-de-educacion-anuncio-el-calendario-escolar-2027',
			vueltaDocentes: '2027-02-10',
			actualizado: '2026-12-02',
		});
		expect(calendarioVigente.jurisdicciones['santa-cruz']?.notas).toContain('262/26');
		expect(calendarioVigente.jurisdicciones['santa-cruz']?.notas).toContain('17/12');
		expect(calendarioVigente.jurisdicciones['santa-cruz']?.notas).toContain('El Chaltén');
		expect(calendarioVigente.jurisdicciones['santa-cruz']?.notas).toContain('190');
		expect(calendarioVigente.jurisdicciones['san-luis']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-02-24',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://sanluis.gov.ar/_uploads/educacion/Decreto%20Calendario%202027.pdf',
			vueltaDocentes: '2027-02-17',
			actualizado: '2026-12-17',
		});
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('16807/2026');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('16807-ME-2026');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('https://sanluis.gov.ar/_uploads/educacion/Calendario%202027_100038.pdf');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('https://agenciasanluis.com/2026/12/03/1238537-san-luis-ya-definio-el-calendario-escolar-2027-las-clases-comenzaran-el-24-de-febrero/');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('https://agenciasanluis.com/2026/12/04/1239125-educacion-brindo-mas-detalles-sobre-el-desarrollo-del-proximo-ciclo-lectivo/');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).not.toContain('no quedó accesible');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('Poggi');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('Raquel Acosta');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('4/12/2026');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('9/7');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('17/2');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('190');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('8/3');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('trimestres');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('16.180');
		expect(calendarioVigente.jurisdicciones['san-luis']?.notas).toContain('no son el inicio del período común');
		expect(calendarioVigente.jurisdicciones['san-luis']?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.tucuman).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf',
			actualizado: '2026-12-19',
		});
		expect(calendarioVigente.jurisdicciones.tucuman?.notas).toContain('Montaldo');
		expect(calendarioVigente.jurisdicciones.tucuman?.notas).toContain('3/11/2026');
		expect(calendarioVigente.jurisdicciones.tucuman?.notas).toContain('17/12/2026');
		expect(calendarioVigente.jurisdicciones.tucuman?.notas).toContain('12 al 23/7');
		expect(calendarioVigente.jurisdicciones.tucuman?.notas).toContain('17/12/2027');
		expect(calendarioVigente.jurisdicciones.tucuman?.notas).toContain('18 de diciembre');
		expect(calendarioVigente.jurisdicciones.tucuman?.notas).toContain('no el fin de 2027');
		expect(calendarioVigente.jurisdicciones.tucuman?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.jujuy).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-19', hasta: '2027-07-30' },
			fin: '2027-12-17',
			fuente: 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf',
			actualizado: '2026-12-19',
		});
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('Teseira');
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('5/12/2026');
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('15/2');
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('17/12/2027');
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('24 de agosto');
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('16 de junio');
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('elmonterizo.com');
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('somosjujuy.com.ar');
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('no precisa el año');
		expect(calendarioVigente.jurisdicciones.jujuy?.notas).toContain('17/12/2026');
		expect(calendarioVigente.jurisdicciones.jujuy?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.jujuy?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['la-pampa']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-23',
			fuente: 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf',
			actualizado: '2026-12-19',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('9/12/2026');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('educacion.lapampa.edu.ar');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('193');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('598');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('788');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('984');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('529/26');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('Galvez');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('ambientación');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('vuelta de los docentes no se informó');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('diariopampero.com');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('infopico.com');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('laarena.com.ar');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.notas).toContain('17/12/2026');
		expect(calendarioVigente.jurisdicciones['la-pampa']?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['la-pampa']?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['san-juan']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			inicioSecundario: '2027-03-03',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf',
			actualizado: '2026-12-19',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('23745-ME-2026');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('30/11/2026');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('10/12/2026');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('educacion.sanjuan.gob.ar');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('16/2/2027');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('8/3');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('22/3');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('29/3');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('10/12');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('Silvia Fuentes');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('codigodocente.com.ar');
		expect(calendarioVigente.jurisdicciones['san-juan']?.notas).toContain('17/12/2026');
		expect(calendarioVigente.jurisdicciones['san-juan']?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['buenos-aires']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-19', hasta: '2027-07-30' },
			fin: '2027-12-21',
			fuente: 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf',
			actualizado: '2026-12-19',
		});
		expect(calendarioVigente.jurisdicciones['buenos-aires']?.notas).toContain('IF-2026-121053388-APN-SGCFE#MCH');
		expect(calendarioVigente.jurisdicciones['buenos-aires']?.notas).toContain('abc.gob.ar');
		expect(calendarioVigente.jurisdicciones['buenos-aires']?.notas).toContain('no trae fecha de presentación de docentes');
		expect(calendarioVigente.jurisdicciones.neuquen).toMatchObject({
			estado: 'oficial',
			inicio: '2027-02-25',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-22',
			fuente: 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf',
			actualizado: '2026-12-19',
		});
		expect(calendarioVigente.jurisdicciones.neuquen?.notas).toContain('1980/25');
		expect(calendarioVigente.jurisdicciones['tierra-del-fuego']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-02-24',
			invierno: { desde: '2027-07-12', hasta: '2027-07-30' },
			fin: '2027-12-23',
			fuente: 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf',
			actualizado: '2026-12-19',
		});
		expect(calendarioVigente.jurisdicciones['tierra-del-fuego']?.notas).toContain('12 al 30 de julio');
		expect(calendarioVigente.jurisdicciones['santiago-del-estero']).toMatchObject({
			estado: 'a-confirmar',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-19', hasta: '2027-07-30' },
			fin: null,
			fuente: 'https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf',
			actualizado: '2026-12-19',
		});
		expect(calendarioVigente.jurisdicciones['santiago-del-estero']?.notas).toContain('17/12/2007');
		expect(calendarioVigente.jurisdicciones['santiago-del-estero']?.notas).toContain('a confirmar');
		expect(calendarioVigente.jurisdicciones.misiones).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-16',
			fuente: 'https://x.com/CGEMisiones/status/2128216451827880009',
			vueltaDocentes: '2027-02-23',
			actualizado: '2026-12-10',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones.misiones?.notas).toContain('821/26');
		expect(calendarioVigente.jurisdicciones.misiones?.notas).toContain('8053/26');
		expect(calendarioVigente.jurisdicciones.misiones?.notas).toContain('3/12');
		expect(calendarioVigente.jurisdicciones.misiones?.notas).toContain('16/12');
		expect(calendarioVigente.jurisdicciones.misiones?.notas).toContain('25/2');
		expect(calendarioVigente.jurisdicciones.misiones?.notas).toContain('29/3');
		expect(calendarioVigente.jurisdicciones.misiones?.notas).toContain('revistacodigos.com');
		expect(calendarioVigente.jurisdicciones.misiones?.notas).not.toMatch(/15\/12|acompañamiento/i);
		expect(calendarioVigente.jurisdicciones.misiones?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.salta).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://www.salta.gob.ar/prensa/noticias/calendario-escolar-2027-las-clases-comenzaran-el-1-de-marzo-y-finalizaran-el-17-de-diciembre-111522',
			actualizado: '2026-12-10',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('093/26');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('190');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('8/3');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('3/12/2027');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('23/8/2027');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('7/1/2028');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('9/6/2028');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('570');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('760');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('900');
		expect(calendarioVigente.jurisdicciones.salta?.notas).toContain('No se informó la vuelta de los docentes');
		expect(calendarioVigente.jurisdicciones.salta?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.salta?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['rio-negro']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-15',
			fuente: 'https://educacion.rionegro.gov.ar/nota/10705',
			actualizado: '2026-12-10',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones['rio-negro']?.notas).toContain('6550/26');
		expect(calendarioVigente.jurisdicciones['rio-negro']?.notas).toContain('Territorios que habitamos');
		expect(calendarioVigente.jurisdicciones['rio-negro']?.notas).toContain('16/2/2027');
		expect(calendarioVigente.jurisdicciones['rio-negro']?.notas).toContain('1/7');
		expect(calendarioVigente.jurisdicciones['rio-negro']?.notas).toContain('30/7');
		expect(calendarioVigente.jurisdicciones['rio-negro']?.notas).toContain('15/12');
		expect(calendarioVigente.jurisdicciones['rio-negro']?.notas).toContain('No se informó la vuelta de los docentes');
		expect(calendarioVigente.jurisdicciones['rio-negro']?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['rio-negro']?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['la-rioja']).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-02',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-03',
			fuente: 'https://agencianoticiaslarioja.com.ar/el-ciclo-lectivo-2027-comenzara-en-la-rioja-el-2-de-marzo/',
			actualizado: '2026-12-21',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('21/12/2026');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('Resolución Ministerial Nº 2942');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('Agencia de Noticias del Gobierno de La Rioja');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('2/3/2027');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('15/3/2027');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('12 al 23/7');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('3/12/2027');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('1/2 al 17/12');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('14 al 17/12');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('2/3 al 2/7');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('26/7 al 26/11');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('equipos técnicos y supervisores el 1/2');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('directivos el 10/2');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('docentes el 15/2');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('22 al 26/2');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('2 al 31/3');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('29/11 al 3/12');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('6 al 13/12');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('16 al 19/2');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('Nueva Rioja');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).toContain('15/12/2026');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).not.toContain('anunciada y a confirmar');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.notas).not.toContain('1/2 al 21/12');
		expect(calendarioVigente.jurisdicciones['la-rioja']?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones['la-rioja']?.inicioSecundario).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.chaco).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-19', hasta: '2027-07-30' },
			fin: '2027-12-17',
			fuente: 'https://dirdocumentacion.educacion.chaco.gob.ar/2026/12/16/calendario-escolar-basico-2027/',
			inicioSecundario: '2027-03-09',
			actualizado: '2026-12-16',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('6188-26');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('RES-2026-6188-29-1610');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('Sofía Elizabeth Petcoff Naidenoff');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('15/12/2026');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('16/12/2026');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('22/2');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('2/3');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('9/3');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('5/4');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('19/7 al 30/7');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('17/12');
		expect(calendarioVigente.jurisdicciones.chaco?.notas).toContain('22/12');
		expect(calendarioVigente.jurisdicciones.chaco?.vueltaDocentes).toBeUndefined();
		expect(calendarioVigente.jurisdicciones.formosa).toMatchObject({
			estado: 'oficial',
			inicio: '2027-03-02',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-17',
			fuente: 'https://www.instagram.com/p/DhEggi9m_IX/',
			vueltaDocentes: '2027-02-15',
			actualizado: '2026-12-18',
			feriadosProvinciales: [],
			sinClases: [],
		});
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('3963/26');
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('17/12/2026');
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('2/3/2027');
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('17/12/2027');
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('15/3/2027');
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('4/12/2027');
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('12 al 23/7/2027');
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('15/2/2027');
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('1/1 al 14/2/2027');
		expect(calendarioVigente.jurisdicciones.formosa?.notas).toContain('NEA HOY');
		expect(calendarioVigente.jurisdicciones.formosa?.inicioSecundario).toBeUndefined();
		expect(provincias.filter((provincia) => calendarioVigente.jurisdicciones[provincia.slug]?.estado === 'oficial')).toHaveLength(23);
		expect(calendarioVigente.jurisdicciones['santiago-del-estero']?.estado).toBe('a-confirmar');
		expect(calendarioVigente.jurisdicciones.misiones?.fin).toBe('2027-12-16');
		expect(calendarioVigente.jurisdicciones['santa-fe']?.fin).toBe('2027-12-17');
		for (const provincia of provincias) {
			expect(vecinasDe(provincia.slug).length).toBeGreaterThan(0);
			if (['buenos-aires', 'caba', 'catamarca', 'chaco', 'cordoba', 'corrientes', 'entre-rios', 'formosa', 'jujuy', 'la-pampa', 'la-rioja', 'neuquen', 'san-juan', 'santa-fe', 'mendoza', 'misiones', 'chubut', 'santa-cruz', 'san-luis', 'salta', 'rio-negro', 'santiago-del-estero', 'tierra-del-fuego', 'tucuman'].includes(provincia.slug)) continue;
			const jurisdiccion = calendarioVigente.jurisdicciones[provincia.slug];
			expect(jurisdiccion?.estado, provincia.slug).toBe('a-confirmar');
			expect(jurisdiccion?.inicio).toBeNull();
			expect(jurisdiccion?.fin).toBeNull();
			expect(jurisdiccion?.fuente).toBeNull();
			expect(jurisdiccion?.invierno).toEqual({ desde: null, hasta: null });
			expect(jurisdiccion?.actualizado, provincia.slug).toBe('2026-11-30');
		}
	});

	it('acepta un anuncio parcial con fuente https y rechaza fechas sin fuente', () => {
		const slugs = provincias.map((provincia) => provincia.slug);
		const copia = structuredClone(calendarioVigente);
		copia.jurisdicciones['entre-rios'] = {
			estado: 'a-confirmar',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: null },
			fin: null,
			fuente: null,
			notas: null,
			feriadosProvinciales: [],
			sinClases: [],
		};
		expect(erroresCalendario(copia, slugs).some((error) => error.includes('entre-rios') && error.includes('fuente'))).toBe(true);
		copia.jurisdicciones['entre-rios']!.fuente = 'https://www.ejemplo.test/anuncio';
		expect(erroresCalendario(copia, slugs)).toEqual([]);
		copia.jurisdicciones['entre-rios']!.inicioSecundario = '2027-03-03';
		expect(erroresCalendario(copia, slugs)).toEqual([]);
		copia.jurisdicciones['entre-rios']!.vueltaDocentes = '2027-02-16';
		expect(erroresCalendario(copia, slugs).some((error) => error.includes('vueltaDocentes'))).toBe(true);
		delete copia.jurisdicciones['entre-rios']!.vueltaDocentes;
		delete copia.jurisdicciones['entre-rios']!.inicioSecundario;
		copia.jurisdicciones['entre-rios']!.invierno = { desde: null, hasta: '2027-07-23' };
		expect(erroresCalendario(copia, slugs).some((error) => error.includes('entre-rios'))).toBe(true);
	});

	it('rechaza un oficial sin fuente y una jurisdicción de más', () => {
		const slugs = provincias.map((provincia) => provincia.slug);
		const copia = structuredClone(calendarioVigente);
		copia.jurisdicciones.mendoza!.estado = 'oficial';
		copia.jurisdicciones.mendoza!.fuente = null;
		expect(erroresCalendario(copia, slugs).some((error) => error.includes('mendoza'))).toBe(true);
		copia.jurisdicciones.mendoza = {
			estado: 'oficial',
			inicio: '2027-03-01',
			invierno: { desde: '2027-07-12', hasta: '2027-07-23' },
			fin: '2027-12-10',
			fuente: 'https://www.argentina.gob.ar/',
			notas: null,
			feriadosProvinciales: [],
			sinClases: [],
		};
		expect(erroresCalendario(copia, slugs)).toEqual([]);
		copia.jurisdicciones.inventada = copia.jurisdicciones.cordoba;
		expect(erroresCalendario(copia, slugs).some((error) => error.includes('inventada'))).toBe(true);
	});
});
