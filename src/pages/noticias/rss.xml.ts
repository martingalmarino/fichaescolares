import type { APIRoute } from 'astro';
import { notasPublicadas } from '../../lib/noticias-carga';
import { rssXml } from '../../lib/noticias';

export const GET: APIRoute = async () => {
	const notas = await notasPublicadas();
	return new Response(rssXml(notas), {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
		},
	});
};
