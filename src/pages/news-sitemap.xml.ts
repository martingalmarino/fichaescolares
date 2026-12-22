import type { APIRoute } from 'astro';
import { notasPublicadas } from '../lib/noticias-carga';
import { newsSitemapXml } from '../lib/noticias';

export const GET: APIRoute = async () => {
	const notas = await notasPublicadas();
	return new Response(newsSitemapXml(notas), {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
