# Noticias docentes

Cada nota es un archivo Markdown en esta carpeta. Un redactor agrega el `.md`, abre un pull request y, cuando se mergea a `main`, el sitio publica la nota.

No dejes notas de prueba en `main`.

## Dónde va cada cosa

- Nota: `src/content/noticias/<slug>.md`
- Imágenes: `public/noticias/<slug>/`
  - `16x9.webp` — 1600×900
  - `4x3.webp` — 1200×900
  - `1x1.webp` — 1200×1200
- URL pública: `/noticias/<jurisdiccion-slug>/<slug>/`  
  Ejemplo: una nota de Córdoba con slug `paritaria-docente-marzo` queda en `/noticias/cordoba/paritaria-docente-marzo/`.

Jurisdicciones y slug de URL:

| Frontmatter | URL |
| --- | --- |
| Nacional | `nacional` |
| CABA | `caba` |
| Buenos Aires | `buenos-aires` |
| Catamarca | `catamarca` |
| Chaco | `chaco` |
| Chubut | `chubut` |
| Córdoba | `cordoba` |
| Corrientes | `corrientes` |
| Entre Ríos | `entre-rios` |
| Formosa | `formosa` |
| Jujuy | `jujuy` |
| La Pampa | `la-pampa` |
| La Rioja | `la-rioja` |
| Mendoza | `mendoza` |
| Misiones | `misiones` |
| Neuquén | `neuquen` |
| Río Negro | `rio-negro` |
| Salta | `salta` |
| San Juan | `san-juan` |
| San Luis | `san-luis` |
| Santa Cruz | `santa-cruz` |
| Santa Fe | `santa-fe` |
| Santiago del Estero | `santiago-del-estero` |
| Tierra del Fuego | `tierra-del-fuego` |
| Tucumán | `tucuman` |

## Frontmatter

Campos obligatorios: `titulo`, `bajada`, `slug`, `categoria`, `jurisdiccion`, `niveles`, `fecha_hecho`, `estado_del_hecho`, `fuentes` (mínimo 1).

- `categoria`: `Paritarias`, `Calendario`, `Concursos`, `Anuncios` o `Formación`.
- `jurisdiccion`: `Nacional`, `CABA`, `Buenos Aires` o una de las 22 provincias restantes, con tildes.
- `niveles`: uno o más de `Inicial`, `Primario`, `Secundario`, `Superior`, `Adultos`, `Especial`, `Artística`, `Técnico`.
- `etiquetas`: hasta 3.
- `autor`: si falta, queda `Redacción Aulita`.
- `publicado`: ISO 8601 con offset `-03:00`, por ejemplo `2026-12-22T12:40:00-03:00`. Sin esta fecha, o con `borrador: true`, la nota no se publica.
- `actualizado`: misma forma que `publicado`. Opcional.
- `fecha_hecho`: día del hecho, `AAAA-MM-DD`.
- `estado_del_hecho`: `Anunciado`, `En curso`, `Confirmado` o `Cerrado`.
- `fuentes`: lista. Cada ítem lleva `organismo`, `url`, `documento_pagina` y `fecha_consulta`.
- Los links a fuentes salen automáticamente con nofollow y en pestaña nueva; el redactor no tiene que agregar nada.
- Si la nota cita más de 3 fuentes, en la página se ven las primeras 3 y el resto queda colapsado en «Ver las N fuentes restantes», para expandir.
- `imagen`: opcional. Si falta, la nota se ve sin foto. Campos: `src`, `alt`, `pie`, `credito`, `licencia`, `origen`. `src` puede ser `16x9.webp` o `/noticias/<slug>/16x9.webp`.
- `seo_titulo` y `seo_descripcion`: opcionales. Si faltan, se usan el título y la bajada.
- `correcciones`: opcional. Cada ítem lleva `fecha`, `dato_previo`, `dato_correcto` y `documento`.
- `borrador`: `true` o `false`. Por defecto `false`.

El cuerpo va debajo del frontmatter, en Markdown. Se pueden usar tablas.

## Plantilla

```md
---
titulo: "Paritaria docente en Córdoba: qué se discute en la nueva ronda"
bajada: "Los gremios piden revisar el salario inicial. Hasta que se firme el acta, montos y fechas siguen abiertos."
slug: paritaria-docente-cordoba
categoria: Paritarias
jurisdiccion: Córdoba
niveles:
  - Primario
  - Secundario
etiquetas:
  - salario
  - paritaria
autor: Redacción Aulita
publicado: "2026-12-22T12:40:00-03:00"
actualizado: "2026-12-22T18:10:00-03:00"
fecha_hecho: "2026-12-22"
estado_del_hecho: En curso
fuentes:
  - organismo: Ministerio de Educación de Córdoba
    url: https://www.cba.gov.ar/
    documento_pagina: Comunicado de la ronda salarial
    fecha_consulta: "2026-12-22"
imagen:
  src: 16x9.webp
  alt: "Docentes en una reunión paritaria"
  pie: "La negociación sigue abierta hasta la firma del acta."
  credito: "Ministerio de Educación de Córdoba"
  licencia: "Uso institucional citado"
  origen: "https://www.cba.gov.ar/"
seo_titulo: "Paritaria docente en Córdoba"
seo_descripcion: "Qué se discute en la ronda salarial docente de Córdoba y qué falta para un acuerdo."
correcciones:
  - fecha: "2026-12-22"
    dato_previo: "La reunión era el lunes."
    dato_correcto: "La reunión es el martes."
    documento: "https://www.cba.gov.ar/"
borrador: true
---

La discusión se concentra en qué parte de la suba se incorpora al básico.

| Tema | Estado |
| --- | --- |
| Básico | En discusión |
| Plazos | En discusión |
```

Mientras `borrador` sea `true`, o si falta `publicado`, la nota no entra a `/noticias/`, al sitemap, al news sitemap ni al RSS.

La portada `/noticias/` muestra la nota más reciente como apertura, dos notas secundarias con foto, una grilla de tarjetas y un lateral de última hora con las 8 más nuevas. Las notas siguientes quedan en `/noticias/pagina/2/` y páginas sucesivas.

## Cómo previsualizar

1. Dejá `borrador: true` o no pongas `publicado`.
2. En la raíz del repo: `astro dev --background`.
3. En desarrollo, un borrador se puede abrir en su URL `/noticias/<jurisdiccion-slug>/<slug>/`. No aparece en la portada.
4. `astro dev status` y `astro dev logs` muestran el servidor. `astro dev stop` lo detiene.
5. Cuando la nota esté lista, poné `borrador: false` y `publicado` con `-03:00`, sacá las notas de prueba y mergeá el PR.

El build valida el schema. Si falta una fuente o el slug tiene tildes, el build falla.
