# Mi presentación

Sitio web personal estático (HTML + CSS + JS, sin dependencias de compilación), listo para GitHub Pages.

## Secciones
| Página | Archivo |
|---|---|
| Bienvenido | `index.html` |
| Conóceme | `conoceme.html` |
| Proyectos digitales | `proyectos.html` (detalle en `proyecto.html?id=...`, se abre en pestaña nueva) |
| Mis conocimientos | `conocimientos.html` |
| Mis gustos | `gustos.html` |

## Cómo personalizarlo
Todo el contenido está en **`js/data.js`**: nombre, textos, fotos, formación, experiencia, proyectos, habilidades y gustos.

- **Fotos:** copia tus imágenes a `img/` y cambia las rutas en `PERFIL.fotoPrincipal` y `PERFIL.fotos` (puedes agregar tantas como quieras).
- **Proyectos:** agrega objetos al array `PROYECTOS`. Si no hay repositorio o web, deja `""` y el botón no aparece.
- **Habilidades:** agrega objetos a `HABILIDADES`. Iconos en [devicon.dev](https://devicon.dev) (ej. `devicon-react-original colored`) o [Font Awesome](https://fontawesome.com/icons).
- **Colores:** cada página tiene su tema en `css/styles.css` (`.theme-bienvenido`, `.theme-conoceme`, etc.).
- **Tiempo del spinner:** `TIEMPO_CARGA_MS` en `js/main.js` (1500 ms).

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub (para la URL `https://tu-usuario.github.io` nómbralo `tu-usuario.github.io`).
2. Sube todos los archivos a la rama `main`.
3. En el repositorio: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
4. En un par de minutos el sitio estará publicado.
