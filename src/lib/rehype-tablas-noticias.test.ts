import { describe, expect, it } from 'vitest';
import rehypeTablasNoticias from './rehype-tablas-noticias.mjs';

function tabla() {
	return {
		type: 'element' as const,
		tagName: 'table',
		properties: {},
		children: [
			{
				type: 'element' as const,
				tagName: 'tbody',
				properties: {},
				children: [
					{
						type: 'element' as const,
						tagName: 'tr',
						properties: {},
						children: [
							{
								type: 'element' as const,
								tagName: 'td',
								properties: {},
								children: [{ type: 'text' as const, value: '$450.000' }],
							},
						],
					},
				],
			},
		],
	};
}

describe('tablas desplazables de noticias', () => {
	it('envuelve cada tabla markdown de una nota', () => {
		const tree = {
			type: 'root' as const,
			children: [
				{
					type: 'element' as const,
					tagName: 'p',
					properties: {},
					children: [{ type: 'text' as const, value: 'Montos' }],
				},
				tabla(),
			],
		};
		rehypeTablasNoticias()(tree, { path: '/repo/src/content/noticias/nota.md' });
		expect(tree.children[1]).toMatchObject({
			tagName: 'div',
			properties: {
				className: ['tabla-scroll'],
				tabIndex: 0,
				role: 'region',
				ariaLabel: 'Tabla desplazable',
			},
		});
		expect((tree.children[1] as { children: { tagName: string }[] }).children[0]?.tagName).toBe('table');
	});

	it('no toca markdown fuera de noticias', () => {
		const tree = { type: 'root' as const, children: [tabla()] };
		rehypeTablasNoticias()(tree, { path: '/repo/src/pages/otra.md' });
		expect(tree.children[0]).toMatchObject({ tagName: 'table' });
	});
});
