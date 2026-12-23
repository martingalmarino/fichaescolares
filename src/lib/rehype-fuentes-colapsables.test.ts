import { describe, expect, it } from 'vitest';
import rehypeFuentesColapsables from './rehype-fuentes-colapsables.mjs';

function item(texto: string, href?: string) {
	return {
		type: 'element' as const,
		tagName: 'li',
		properties: {},
		children: href
			? [
					{
						type: 'element' as const,
						tagName: 'a',
						properties: { href, target: '_blank', rel: 'nofollow noopener noreferrer' },
						children: [{ type: 'text' as const, value: texto }],
					},
				]
			: [{ type: 'text' as const, value: texto }],
	};
}

function arbol(items: ReturnType<typeof item>[]) {
	return {
		type: 'root' as const,
		children: [
			{
				type: 'element' as const,
				tagName: 'h2',
				properties: {},
				children: [{ type: 'text' as const, value: 'Fuentes' }],
			},
			{
				type: 'element' as const,
				tagName: 'ul',
				properties: {},
				children: items,
			},
		],
	};
}

describe('lista de fuentes en el markdown de noticias', () => {
	it('no toca una lista de 3 fuentes o menos', () => {
		const tree = arbol([item('Uno'), item('Dos'), item('Tres')]);
		rehypeFuentesColapsables()(tree, { path: '/repo/src/content/noticias/nota.md' });
		expect(tree.children).toHaveLength(2);
		expect(tree.children[1]).toMatchObject({ tagName: 'ul' });
		expect((tree.children[1] as { children: unknown[] }).children).toHaveLength(3);
	});

	it('deja 3 visibles y el resto en details, con los enlaces en el HTML', () => {
		const tree = arbol([
			item('Uno', 'https://ejemplo.gob.ar/1'),
			item('Dos', 'https://ejemplo.gob.ar/2'),
			item('Tres', 'https://ejemplo.gob.ar/3'),
			item('Cuatro', 'https://ejemplo.gob.ar/4'),
			item('Cinco', 'https://ejemplo.gob.ar/5'),
			item('Seis', 'https://ejemplo.gob.ar/6'),
		]);
		rehypeFuentesColapsables()(tree, { path: '/repo/src/content/noticias/nota.md' });
		expect(tree.children).toHaveLength(3);
		const lista = tree.children[1] as { tagName: string; children: { children: { properties: { href: string } }[] }[] };
		expect(lista.tagName).toBe('ul');
		expect(lista.children).toHaveLength(3);
		const details = tree.children[2] as {
			tagName: string;
			children: [
				{ tagName: string; children: { value: string }[] },
				{ tagName: string; children: { children: { properties: { href: string; rel: string; target: string } }[] }[] },
			];
		};
		expect(details.tagName).toBe('details');
		expect(details.children[0].tagName).toBe('summary');
		expect(details.children[0].children[0]?.value).toBe('Ver las 3 fuentes restantes');
		expect(details.children[1].tagName).toBe('ul');
		expect(details.children[1].children).toHaveLength(3);
		expect(details.children[1].children[0]?.children[0]?.properties).toMatchObject({
			href: 'https://ejemplo.gob.ar/4',
			target: '_blank',
			rel: 'nofollow noopener noreferrer',
		});
		expect(details.children[1].children[2]?.children[0]?.properties.href).toBe('https://ejemplo.gob.ar/6');
	});

	it('no aplica fuera de la colección noticias', () => {
		const tree = arbol([item('Uno'), item('Dos'), item('Tres'), item('Cuatro')]);
		rehypeFuentesColapsables()(tree, { path: '/repo/src/pages/otra.md' });
		expect(tree.children).toHaveLength(2);
		expect((tree.children[1] as { children: unknown[] }).children).toHaveLength(4);
	});
});
