import { esArchivoNoticia } from './rehype-enlaces-noticias.mjs';

const CLASE_SCROLL = 'tabla-scroll';

/** @param {import('hast').Nodes} nodo */
function yaEnvuelta(nodo) {
	if (nodo.type !== 'element' || nodo.tagName !== 'div') return false;
	const clase = nodo.properties?.className;
	if (Array.isArray(clase)) return clase.includes(CLASE_SCROLL);
	return typeof clase === 'string' && clase.split(/\s+/).includes(CLASE_SCROLL);
}

/** @param {import('hast').Element} tabla */
function envoltorio(tabla) {
	return {
		type: 'element',
		tagName: 'div',
		properties: {
			className: [CLASE_SCROLL],
			tabIndex: 0,
			role: 'region',
			ariaLabel: 'Tabla desplazable',
		},
		children: [tabla],
	};
}

/** @param {import('hast').Parents} padre */
function envolverEnPadre(padre) {
	if (!Array.isArray(padre.children)) return;
	for (let i = 0; i < padre.children.length; i++) {
		const nodo = padre.children[i];
		if (nodo.type !== 'element') continue;
		if (yaEnvuelta(nodo)) continue;
		if (nodo.tagName === 'table') {
			padre.children[i] = envoltorio(nodo);
			continue;
		}
		envolverEnPadre(nodo);
	}
}

export default function rehypeTablasNoticias() {
	/**
	 * @param {import('hast').Root} tree
	 * @param {{ path?: string, history?: string[] }} file
	 */
	return function transformar(tree, file) {
		if (!esArchivoNoticia(file)) return;
		envolverEnPadre(tree);
	};
}
