import { describe, expect, it } from 'vitest';
import rehypeEnlacesNoticias, { esArchivoNoticia, esEnlaceExterno } from './rehype-enlaces-noticias.mjs';

describe('enlaces externos de noticias', () => {
	it('distingue internos, relativos y externos', () => {
		expect(esEnlaceExterno('/calendario-escolar-2027/')).toBe(false);
		expect(esEnlaceExterno('/vacaciones-de-invierno-2027/')).toBe(false);
		expect(esEnlaceExterno('https://www.aulita.com.ar/noticias/')).toBe(false);
		expect(esEnlaceExterno('https://aulita.com.ar/calendario-escolar-2027/neuquen/')).toBe(false);
		expect(esEnlaceExterno('https://www.neuqueninforma.gob.ar/noticias/2026/12/22/269404')).toBe(true);
		expect(esEnlaceExterno('https://diarioneuquino.com.ar/nota/')).toBe(true);
		expect(esEnlaceExterno('mailto:redaccion@aulita.com.ar')).toBe(false);
	});

	it('aplica solo a markdown de la colección noticias', () => {
		expect(esArchivoNoticia({ path: '/repo/src/content/noticias/neuquen-calendario-escolar-2027-2028.md' })).toBe(true);
		expect(esArchivoNoticia({ path: '/repo/src/content/noticias/README.md' })).toBe(false);
		expect(esArchivoNoticia({ path: '/repo/src/pages/otra.md' })).toBe(false);
	});

	it('marca el enlace externo y deja el interno igual', () => {
		const tree = {
			type: 'root' as const,
			children: [
				{
					type: 'element' as const,
					tagName: 'p',
					properties: {},
					children: [
						{
							type: 'element' as const,
							tagName: 'a',
							properties: { href: 'https://www.neuqueninforma.gob.ar/nota' },
							children: [{ type: 'text' as const, value: 'Gobierno' }],
						},
						{
							type: 'element' as const,
							tagName: 'a',
							properties: { href: '/calendario-escolar-2027/' },
							children: [{ type: 'text' as const, value: 'calendario' }],
						},
					],
				},
			],
		};
		const transformar = rehypeEnlacesNoticias();
		transformar(tree, { path: '/repo/src/content/noticias/nota.md' });
		const [externo, interno] = tree.children[0]!.children.filter((nodo) => nodo.type === 'element');
		expect(externo).toMatchObject({
			properties: {
				href: 'https://www.neuqueninforma.gob.ar/nota',
				target: '_blank',
				rel: 'nofollow noopener noreferrer',
			},
		});
		expect(interno).toMatchObject({
			properties: { href: '/calendario-escolar-2027/' },
		});
		expect((interno as { properties: Record<string, unknown> }).properties.rel).toBeUndefined();
		expect((interno as { properties: Record<string, unknown> }).properties.target).toBeUndefined();
	});
});
