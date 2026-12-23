import { describe, expect, it } from 'vitest';
import { partirFuentes, textoFuentesRestantes } from './fuentes-colapsables.mjs';

describe('fuentes colapsables', () => {
	it('deja visibles todas las fuentes cuando hay 3 o menos', () => {
		expect(partirFuentes(['a', 'b', 'c'])).toEqual({ visibles: ['a', 'b', 'c'], restantes: [] });
		expect(partirFuentes(['a'])).toEqual({ visibles: ['a'], restantes: [] });
	});

	it('muestra las primeras 3 y deja el resto para expandir', () => {
		expect(partirFuentes(['a', 'b', 'c', 'd', 'e', 'f'])).toEqual({
			visibles: ['a', 'b', 'c'],
			restantes: ['d', 'e', 'f'],
		});
	});

	it('arma el texto del resumen en español', () => {
		expect(textoFuentesRestantes(1)).toBe('Ver la fuente restante');
		expect(textoFuentesRestantes(3)).toBe('Ver las 3 fuentes restantes');
	});
});
