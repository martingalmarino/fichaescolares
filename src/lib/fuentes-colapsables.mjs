export const FUENTES_VISIBLES = 3;

/** @template T @param {T[]} fuentes */
export function partirFuentes(fuentes) {
	if (!Array.isArray(fuentes) || fuentes.length <= FUENTES_VISIBLES) {
		return { visibles: fuentes ?? [], restantes: [] };
	}
	return {
		visibles: fuentes.slice(0, FUENTES_VISIBLES),
		restantes: fuentes.slice(FUENTES_VISIBLES),
	};
}

/** @param {number} cantidad */
export function textoFuentesRestantes(cantidad) {
	if (cantidad === 1) return 'Ver la fuente restante';
	return `Ver las ${cantidad} fuentes restantes`;
}
