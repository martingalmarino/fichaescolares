import { esArchivoNoticia } from './rehype-enlaces-noticias.mjs';
import { FUENTES_VISIBLES, partirFuentes, textoFuentesRestantes } from './fuentes-colapsables.mjs';

/** @param {import('hast').Nodes | undefined} nodo */
function textoDe(nodo) {
	if (!nodo) return '';
	if (nodo.type === 'text') return nodo.value;
	if ('children' in nodo && Array.isArray(nodo.children)) {
		return nodo.children.map(textoDe).join('');
	}
	return '';
}

/** @param {import('hast').Nodes} nodo */
function esEncabezadoFuentes(nodo) {
	return (
		nodo.type === 'element' &&
		(nodo.tagName === 'h2' || nodo.tagName === 'h3') &&
		textoDe(nodo).trim().toLowerCase() === 'fuentes'
	);
}

/** @param {import('hast').Nodes} nodo */
function esLista(nodo) {
	return nodo.type === 'element' && (nodo.tagName === 'ul' || nodo.tagName === 'ol');
}

/** @param {import('hast').ElementContent[]} hijos */
function itemsDeLista(hijos) {
	return hijos.filter((hijo) => hijo.type === 'element' && hijo.tagName === 'li');
}

/**
 * @param {import('hast').Element} lista
 * @param {import('hast').ElementContent[]} restantes
 */
function detailsRestantes(lista, restantes) {
	return {
		type: 'element',
		tagName: 'details',
		properties: { className: ['fuentes-restantes'] },
		children: [
			{
				type: 'element',
				tagName: 'summary',
				properties: {},
				children: [{ type: 'text', value: textoFuentesRestantes(restantes.length) }],
			},
			{
				type: 'element',
				tagName: lista.tagName,
				properties: { ...(lista.properties ?? {}) },
				children: restantes,
			},
		],
	};
}

/** @param {import('hast').Parents} padre */
function colapsarEnPadre(padre) {
	if (!Array.isArray(padre.children)) return;
	for (let i = 0; i < padre.children.length; i++) {
		const nodo = padre.children[i];
		if (!esEncabezadoFuentes(nodo)) continue;
		let j = i + 1;
		while (j < padre.children.length) {
			const siguiente = padre.children[j];
			if (siguiente.type === 'text' && !siguiente.value.trim()) {
				j += 1;
				continue;
			}
			if (siguiente.type === 'comment') {
				j += 1;
				continue;
			}
			break;
		}
		const lista = padre.children[j];
		if (!lista || !esLista(lista) || lista.type !== 'element') continue;
		const items = itemsDeLista(lista.children);
		if (items.length <= FUENTES_VISIBLES) continue;
		const { visibles, restantes } = partirFuentes(items);
		const visiblesSet = new Set(visibles);
		lista.children = lista.children.filter((hijo) => hijo.type !== 'element' || hijo.tagName !== 'li' || visiblesSet.has(hijo));
		padre.children.splice(j + 1, 0, detailsRestantes(lista, restantes));
	}
}

/** @param {import('hast').Nodes} nodo */
function visitar(nodo) {
	if (nodo.type === 'root' || nodo.type === 'element') {
		colapsarEnPadre(nodo);
		if (Array.isArray(nodo.children)) {
			for (const hijo of nodo.children) visitar(hijo);
		}
	}
}

export default function rehypeFuentesColapsables() {
	/**
	 * @param {import('hast').Root} tree
	 * @param {{ path?: string, history?: string[] }} file
	 */
	return function transformar(tree, file) {
		if (!esArchivoNoticia(file)) return;
		visitar(tree);
	};
}
