const REL_EXTERNO = 'nofollow noopener noreferrer';
const HOSTS_INTERNOS = new Set(['aulita.com.ar', 'www.aulita.com.ar']);

/** @param {unknown} href */
export function esEnlaceExterno(href) {
	if (typeof href !== 'string') return false;
	const valor = href.trim();
	if (!valor) return false;
	if (valor.startsWith('#') || valor.startsWith('?') || valor.startsWith('/') || valor.startsWith('./') || valor.startsWith('../')) {
		return false;
	}
	try {
		const url = valor.startsWith('//') ? new URL(`https:${valor}`) : new URL(valor);
		if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
		const host = url.hostname.replace(/\.$/, '').toLowerCase();
		return host.length > 0 && !HOSTS_INTERNOS.has(host);
	} catch {
		return false;
	}
}

/** @param {{ path?: string, history?: string[] } | undefined} file */
export function esArchivoNoticia(file) {
	const rutas = [file?.path, ...(file?.history ?? [])]
		.filter(Boolean)
		.map((ruta) => String(ruta).replaceAll('\\', '/'));
	if (rutas.length === 0) return true;
	return rutas.some((ruta) => ruta.includes('/content/noticias/') && ruta.endsWith('.md') && !ruta.endsWith('/README.md'));
}

/** @param {import('hast').Nodes} nodo @param {(nodo: import('hast').Nodes) => void} fn */
function visitar(nodo, fn) {
	fn(nodo);
	if ('children' in nodo && Array.isArray(nodo.children)) {
		for (const hijo of nodo.children) visitar(hijo, fn);
	}
}

export default function rehypeEnlacesNoticias() {
	/**
	 * @param {import('hast').Root} tree
	 * @param {{ path?: string, history?: string[] }} file
	 */
	return function transformar(tree, file) {
		if (!esArchivoNoticia(file)) return;
		visitar(tree, (nodo) => {
			if (nodo.type !== 'element' || nodo.tagName !== 'a') return;
			const href = nodo.properties?.href;
			if (!esEnlaceExterno(typeof href === 'string' ? href : Array.isArray(href) ? href.join(' ') : href)) return;
			nodo.properties = nodo.properties ?? {};
			nodo.properties.target = '_blank';
			nodo.properties.rel = REL_EXTERNO;
		});
	};
}
