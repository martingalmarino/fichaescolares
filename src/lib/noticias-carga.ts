import { getCollection, type CollectionEntry } from 'astro:content';
import { estaPublicada, ordenarPorPublicacion } from './noticias';

export type EntradaNoticia = CollectionEntry<'noticias'>;

export async function todasLasNoticias(): Promise<EntradaNoticia[]> {
	return getCollection('noticias');
}

export async function notasPublicadas(): Promise<EntradaNoticia[]> {
	const notas = await getCollection('noticias', ({ data }) => estaPublicada(data));
	return ordenarPorPublicacion(notas);
}

export function notaVisibleEnDesarrollo(entrada: EntradaNoticia): boolean {
	return estaPublicada(entrada.data) || import.meta.env.DEV;
}
