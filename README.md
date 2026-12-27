# 0bedev

## Publicar un artículo
1. Copia `_plantillas/articulo.html` a `pages/<seccion>/<categoria>/<slug>.html`.
2. Ajusta `data-section`, `data-category`, `data-post`, el título y la descripción.
3. Completa `meta name="article:date"` y `meta name="article:tags"` en el artículo.
4. Añade el artículo al arreglo `posts` de `assets/data/posts.json`.

Ejemplo:

```json
{
  "section": "tutos",
  "category": "linux",
  "slug": "mi-nuevo-articulo",
  "title": "Mi nuevo artículo",
  "description": "Descripción breve.",
  "date": "2026-12-27",
  "tags": ["linux", "terminal"]
}
```

## Añadir categoría o sección
Edita `SITE` en `assets/js/data/site.js` y crea su `index.html` copiando uno existente de `pages/`.
