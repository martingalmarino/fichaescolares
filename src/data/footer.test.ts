import { describe, expect, it } from 'vitest';
import { columnas, legales, proximasFooter } from './footer';

describe('pie', () => {
	it('enlaza hubs y no manda a herramientas que no existen', () => {
		const hrefs = [...columnas.flatMap((columna) => columna.links.map((enlace) => enlace.href)), ...legales.map((enlace) => enlace.href), ...proximasFooter.map((fecha) => fecha.href)];
		expect(hrefs.some((href) => /diploma|sorteador/.test(href))).toBe(false);
		expect(hrefs).toContain('/etiquetas-escolares/');
		expect(hrefs).toContain('/planificador-docente-2027/');
		expect(hrefs).toContain('/agenda-docente-2027/');
		expect(hrefs).toContain('/planificacion-anual/');
		expect(hrefs).toContain('/registro-de-asistencia/');
		expect(hrefs).toContain('/mapas/');
		expect(hrefs).toContain('/calendario-escolar-2027/');
		expect(hrefs).toContain('/vacaciones-de-invierno-2027/');
		expect(hrefs.some((href) => href.startsWith('/provincias/'))).toBe(false);
		expect(proximasFooter).toHaveLength(6);
		expect(columnas).toHaveLength(4);
	});

	it('marca el generador de hojas como enlace externo', () => {
		const fichas = columnas.find((columna) => columna.titulo === 'Fichas para imprimir');
		const enlace = fichas?.links.find((item) => item.href === 'https://www.papelapunto.com.ar/');
		expect(enlace).toEqual({ label: 'Generador de hojas para imprimir', href: 'https://www.papelapunto.com.ar/', externo: true });
	});
});
