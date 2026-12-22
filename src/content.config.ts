import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
	CATEGORIAS,
	ESTADOS_HECHO,
	JURISDICCIONES,
	NIVELES,
	esFechaPublicacion,
} from './lib/noticias';

const fechaDia = z
	.union([z.string(), z.date()])
	.transform((valor) => (valor instanceof Date ? valor.toISOString().slice(0, 10) : valor.trim()))
	.refine((valor) => /^\d{4}-\d{2}-\d{2}$/.test(valor), 'Usá una fecha AAAA-MM-DD');

const fechaPublicacion = z
	.union([z.string(), z.date()])
	.transform((valor) => {
		if (valor instanceof Date) {
			const local = new Date(valor.getTime() - 3 * 60 * 60 * 1000);
			const iso = local.toISOString().replace(/\.\d{3}Z$/, '');
			return `${iso}-03:00`;
		}
		return valor.trim();
	})
	.refine((valor) => esFechaPublicacion(valor), 'publicado y actualizado van en ISO 8601 con offset -03:00');

const fuente = z.object({
	organismo: z.string().min(1),
	url: z.string().url(),
	documento_pagina: z.string().min(1),
	fecha_consulta: fechaDia,
});

const imagen = z.object({
	src: z.string().min(1),
	alt: z.string().min(1),
	pie: z.string().min(1),
	credito: z.string().min(1),
	licencia: z.string().min(1),
	origen: z.string().min(1),
});

const correccion = z.object({
	fecha: fechaDia,
	dato_previo: z.string().min(1),
	dato_correcto: z.string().min(1),
	documento: z.string().min(1),
});

const noticias = defineCollection({
	loader: glob({
		base: './src/content/noticias',
		pattern: ['**/*.md', '!**/README.md'],
	}),
	schema: z
		.object({
			titulo: z.string().min(1),
			bajada: z.string().min(1),
			slug: z
				.string()
				.min(1)
				.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'El slug va en minúsculas, sin tildes y con guiones'),
			categoria: z.enum(CATEGORIAS),
			jurisdiccion: z.enum(JURISDICCIONES),
			niveles: z.array(z.enum(NIVELES)).min(1),
			etiquetas: z.array(z.string().min(1)).max(3).default([]),
			autor: z.string().min(1).default('Redacción Aulita'),
			publicado: fechaPublicacion.optional(),
			actualizado: fechaPublicacion.optional(),
			fecha_hecho: fechaDia,
			estado_del_hecho: z.union([z.enum(ESTADOS_HECHO), z.string().min(1)]),
			fuentes: z.array(fuente).min(1),
			imagen: imagen.optional(),
			seo_titulo: z.string().min(1).optional(),
			seo_descripcion: z.string().min(1).optional(),
			correcciones: z.array(correccion).optional(),
			borrador: z.boolean().default(false),
		})
		.superRefine((datos, ctx) => {
			if (!datos.borrador && !datos.publicado) {
				ctx.addIssue({
					code: z.ZodIssueCode.custom,
					path: ['publicado'],
					message: 'Una nota publicada necesita fecha publicado. Sin fecha o con borrador: true no se publica.',
				});
			}
		}),
});

export const collections = { noticias };
