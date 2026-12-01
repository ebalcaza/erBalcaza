# CLAUDE.md — Notas del proyecto "paginaPresentacion"

Notas para Claude: leelas antes de hacer cualquier cambio en este sitio.
Mantené este archivo actualizado cuando cambie la estructura, se agreguen secciones o el usuario pida reglas nuevas.

## Qué es
Sitio de presentación personal **estático** (HTML + CSS + JS puro, sin build, sin npm) que se publica en **GitHub Pages**.
Los requisitos están en `instrucciones1.txt` (originales) y `fix2.txt` (paleta y fondos). Si hay contradicción, manda el archivo más nuevo.
El usuario escribe en español (rioplatense: "vos", "mate"). Los textos del sitio y las respuestas van en ese mismo registro.

## Requisitos que NO hay que romper (de instrucciones1.txt)
1. Debe funcionar en GitHub Pages: rutas **relativas** (`css/...`, `img/...`) y nada que requiera servidor ni build.
2. Toda pantalla tiene un **fondo con degradé VERTICAL de 3 o 4 colores** de la paleta (fix3 + pedido posterior): el más brillante va arriba y se oscurece hasta **terminar en negro** abajo, para dar profundidad. No volver a degradés diagonales.
   - **SIN divisiones:** el usuario pidió quitarlas. Esto reemplaza el requisito de "al menos una división" de `instrucciones1.txt`. No volver a agregarlas salvo que lo pida.
   - El protagonismo es lo visual; el contenido es poco.
2b. **Paleta obligatoria (fix2):** negro, azul, verde, gris, marrón, dorado + **bordó** (el color extra que elegí), con varios tonos de cada uno. No usar colores fuera de la paleta; usar siempre las variables `--<color>-<1..5>` de `:root` (1 es el más oscuro, 5 el más claro).
3. Toda pantalla muestra un **spinner durante 1,5 s** al cargar (`#loader`, `TIEMPO_CARGA_MS = 1500` en `js/main.js`).
4. Secciones: bienvenido, conóceme, proyectos digitales, mis conocimientos, mis gustos.
5. Los proyectos se muestran en cards (imagen + título + descripción corta). Al hacer clic se abre el detalle en una **ventana nueva** (`target="_blank"`), con links a GitHub y a la web si existen.
6. Se pueden mostrar una o varias fotos (`PERFIL.fotos`).

## Arquitectura
```
index.html, conoceme.html, proyectos.html, proyecto.html,
conocimientos.html, gustos.html   → TODAS son el mismo esqueleto vacío
css/styles.css                    → todos los estilos + un tema de color por página
js/data.js                        → TODO el contenido (único archivo que edita el usuario)
js/main.js                        → spinner, nav, footer y una función de render por página
img/                              → fotos e imágenes de proyectos (hoy son SVG de ejemplo)
.nojekyll                         → evita el procesado Jekyll de GitHub Pages
README.md                         → guía para el usuario (cómo editar y publicar)
```

### Cómo se arma cada página
- Cada HTML tiene: `#loader`, `.bg` (con `.bg-blob.b1` y `.bg-blob.b2`), `<header id="site-nav">`, `<main id="content">` y `<footer id="site-footer">`.
- `<body class="theme-X" data-page="Y">`:
  - `theme-X` define los colores (variables CSS).
  - `data-page` elige la función en `RENDERERS` de `main.js`, que escribe el HTML dentro de `#content` a partir de `data.js`.
- `proyecto.html` usa `data-page="proyecto"` y `theme-proyectos`; lee `?id=` de la URL y busca en `PROYECTOS`. En la navegación marca "Proyectos" como activo.
- **Fondo (todo en CSS):**
  - **Body:** `linear-gradient(to bottom, --bg1 0%, --bg2 30%, --bg3 65%, --negro-1 100%)` más un `radial-gradient` suave arriba al centro con `--glow` al 40% (`color-mix`), que hace de "luz desde arriba". El `.loader` usa el mismo degradé.
  - **`.bg`:** capa fija. Las capas van en este orden: `.bg-pattern` → `.bg-blob.b1/.b2` (luces difusas arriba, opacidad 0.22) → `.bg-shapes` → `.bg-grain`. No hay viñeta ni divisiones.
  - **Texturas:**
    - `.bg-grain` es ruido SVG (feTurbulence) con `opacity 0.09` y `mix-blend-mode: overlay`, en todas las secciones.
    - `.bg-pattern` usa `--pattern`, `--pattern-size` y `--pattern-pos`, que se definen por tema en el bloque "Texturas" del CSS:
      - bienvenido: grilla de puntos
      - conoceme: trama de tela
      - proyectos: cuadrícula tipo plano técnico
      - conocimientos: puntos intercalados
      - gustos: ondas concéntricas tipo vinilo
  - **Formas:** `FORMAS_FONDO` en `main.js` es una lista **fija** por tema.
    - Cada forma tiene `tipo` (anillo|circulo|cuadrado|triangulo|cruz|puntos), `x`/`y` en %, `t` en vmin, `r` en grados y `acento` (usa `--accent`).
    - `renderFormas()` las dibuja como `<span class="forma forma-TIPO">`, con `translate` y `rotate` como propiedades individuales, para que la animación `derivar` (transform) no las pise.
  - **Máscara:** patrón y formas se desvanecen hacia abajo (`mask-image`), así el negro de abajo queda limpio.
  - **Cuidado con la ubicación de las formas:** si caen detrás de una tarjeta, se ven a través del vidrio. Ubicarlas en márgenes y en la zona alta (`y` ≤ 70). Verificar con captura.
  - **Lección:** las capas sobre el fondo (viñeta, franjas, manchas fuertes) tapaban el degradé vertical. El usuario solo lo notaba en el loader. Cualquier efecto nuevo sobre el fondo tiene que ser sutil y respetar "brillante arriba → negro abajo".
- El nav y el footer se generan desde JS (`renderNav`, `renderFooter`) usando el array `SECCIONES`, así que no hay que copiarlos en cada HTML.
- Cuando termina el spinner se agrega `body.ready`, que dispara la animación de entrada de `main` y `.footer`.
- El head de cada HTML se generó con un script de bash. Si cambia el `<head>` (fuentes, CDNs), hay que editar **los 6 archivos** por igual.

### Dependencias externas (CDN, versiones fijas)
- Google Fonts: Poppins.
- Font Awesome 6.5.1 (cdnjs): íconos generales, `fa-solid`/`fa-brands`/`fa-regular`.
- Devicon v2.16.0 (jsDelivr): íconos de lenguajes, `devicon-<nombre>-<variante> colored`.

## Estructuras de datos (js/data.js)
- `PERFIL`: nombre, titulo, ubicacion, email, github, linkedin, fotoPrincipal, `fotos[{src,alt}]`, saludo, mensajeBienvenida, presentacionCorta, `datosCuriosos[]`, `sobreMi[]` (párrafos), `datos[{icono,etiqueta,valor}]`, `formacion[{titulo,institucion,periodo,descripcion}]`, `experiencia[{puesto,empresa,periodo,descripcion}]`.
- `PROYECTOS[]`: `{id, titulo, imagen, resumen, descripcion[], tecnologias[], rol, fecha, repositorio, web}`. `id` va sin espacios y debe ser único. Si `repositorio`/`web` son `""`, el botón se oculta.
- `HABILIDADES[]`: `{nombre, icono, categoria}`. Se agrupan automáticamente por `categoria` (hoy: Lenguajes, Herramientas, Diseño).
- `GUSTOS`: `{musica[], actividades[], compartir[]}`, cada ítem es `{icono, nombre, detalle}`.
- Estado actual: **todo el contenido es de ejemplo** ("Tu Nombre", "tu-usuario"…). El usuario todavía no dio sus datos reales.

## Recetas para cambios frecuentes

**Agregar una habilidad** → una línea nueva en `HABILIDADES`. Buscá el ícono en devicon.dev; si no existe, usá Font Awesome (`fa-solid fa-...`). Los íconos `fa-solid` se tiñen con `--accent` (regla `.skill .fa-solid`). Los devicon sin versión "colored" (por ejemplo github) necesitan un color en CSS, como `.skill .devicon-github-original`.

**Agregar un proyecto** → un objeto nuevo en `PROYECTOS` y su imagen en `img/` (proporción ideal 16:10).

**Agregar fotos** → copiá el archivo a `img/` y agregalo en `PERFIL.fotos`. En la galería, la primera foto ocupa el ancho completo (2:1) y las demás van en cuadrícula de 2 columnas.

**Agregar una sección nueva** (por ejemplo "contacto"):
1. Copiá cualquier HTML, cambiá `<title>`, `data-page="contacto"` y `class="theme-contacto"`.
2. Agregá `{ id, nombre, href, icono }` a `SECCIONES` en `main.js`.
3. Agregá `contacto() {...}` en `RENDERERS` (usá los helpers `setHTML`, `encabezado` y `timeline`).
4. Agregá `.theme-contacto { --bg1..--accent-2 }` en `styles.css`.
5. Si el contenido es editable, poné sus datos en `data.js`.
6. Si hay más secciones en el nav, revisá que entre en desktop. El menú pasa a hamburguesa en `max-width: 900px`.

**Cambiar colores de una sección** → editá su bloque `.theme-*` en `styles.css`, siempre con variables de la paleta (`var(--azul-3)`, etc.). Variables:
- `--bg1/--bg2/--bg3`: degradado vertical del body, de brillante a oscuro, con colores distintos entre sí. Le sigue el negro.
- `--glow`: brillo radial suave arriba al centro.
- `--blob1/--blob2`: luces difusas.
- `--accent/--accent-2`: botones, íconos, nav activo, títulos. Tienen que ser tonos claros (4–5) porque el texto de los botones es `#111`.

Asignación actual:
| Sección | Degradé vertical (3-4 colores, arriba → abajo) | Brillo `--glow` |
|---|---|---|
| Bienvenido | azul-4 → azul-2 → verde-1 → negro | azul-4 |
| Conóceme | dorado-2 → marron-3 → marron-1 → negro | dorado-4 |
| Proyectos | gris-3 → azul-3 → azul-1 → negro | azul-4 |
| Conocimientos | verde-4 → gris-2 → azul-1 → negro | verde-4 |
| Gustos | dorado-2 → bordo-3 → marron-1 → negro | bordo-5 |

**Cambiar la paleta** → variables `--negro-1` … `--bordo-5` en `:root`. Si cambia un tono, cambia en todo el sitio.

**Cambiar el fondo de una sección** → `--bg1/--bg2/--bg3/--glow` en su bloque de "Temas por sección".
- `--bg1` tiene que ser el tono más brillante (2–4) y `--bg3` uno oscuro (1). El negro final está fijo en el `body`.
- Conviene que `--bg1`, `--bg2` y `--bg3` sean de **colores distintos** de la paleta (pedido del usuario: 3 o 4 colores por fondo).
- Los stops (0/30/65/100%) son comunes a todas las secciones y están en `body` y en `.loader`, que tienen que quedar iguales.
- Evitá un `--bg1` muy claro, como gris-4 o dorado-3 o más: el texto blanco y los títulos dorados pierden contraste arriba.

**Agregar, mover o quitar formas del fondo** → editar `FORMAS_FONDO` en `main.js`. Para un tipo nuevo, agregar la clase `.forma-NUEVO` en el CSS (bloque "Formas").

**Cambiar la textura de una sección** → `--pattern` en el bloque `.theme-X` de "Texturas" (`styles.css`). Mantener la opacidad del patrón entre 0.03 y 0.16 para que no tape el degradé.

**Cambiar la duración del spinner** → `TIEMPO_CARGA_MS` en `main.js`.

## Precauciones
- `data.js` se carga **antes** que `main.js`; no cambiar ese orden. Las constantes son globales (no hay módulos ES), así el sitio también abre con doble clic (`file://`).
- El contenido se inserta con `innerHTML` y template strings sin escapar. Es aceptable porque los datos son del propio dueño; no meter contenido de terceros por esa vía.
- `.photo-ring` gira y la `img` interna gira al revés para quedar quieta. Si se toca una animación, hay que tocar las dos.
- `color-mix()` se usa en sombras y chips (navegadores modernos). Si hiciera falta compatibilidad vieja, reemplazar por rgba.
- `prefers-reduced-motion` desactiva las animaciones, salvo el spinner.
- Si cambia algo que el usuario debe saber para editar el sitio, actualizar también `README.md`.

## Verificación después de un cambio
- Sintaxis JS: `node -e "new (require('vm').Script)(require('fs').readFileSync('js/data.js','utf8')+require('fs').readFileSync('js/main.js','utf8'))"`.
- Visual: abrir `index.html` en el navegador y recorrer las 5 secciones y un detalle de proyecto (`proyecto.html?id=proyecto-uno`), además de un id inexistente.
- Probar a ancho de celular (~375px): menú hamburguesa, hero en una columna, sin scroll horizontal.

## Historial
- 2026-11-17: versión inicial creada a partir de `instrucciones1.txt`. Contenido de ejemplo; todavía no se verificó en navegador.
- 2026-11-17: `fix2.txt`:
  - Paleta nueva (negro, azul, verde, gris, marrón, dorado + bordó) con 5 tonos por color.
  - `.bg-split` fijo reemplazado por divisiones aleatorias generadas en JS (2 a 4, con ángulo aleatorio) y ángulo aleatorio también en el degradé del body.
  - SVG de ejemplo recoloreados con la nueva paleta.
- 2026-11-17: pedido del usuario:
  - Se agregaron fondos radiales (2 luces radiales en el body y algunas divisiones con `radial-gradient`).
  - Máximo 3 divisiones.
  - Divisiones **fijas por sección** en CSS. Se eliminó `generarDivisiones()` de `main.js`.
- 2026-11-17: aclaración del usuario: "aleatorio" significa ángulo no elegido a mano pero que no cambie al recargar. Se agregaron `aplicarAngulosFondo()` + `generadorConSemilla()` y se quitaron los `rotate()` y `--bg-angle` escritos a mano en CSS. Ángulos actuales con semilla 1 (fondo/d1/d2/[d3 ya eliminada]):
  - bienvenido: 305/63/345/117
  - conoceme: 24/262/70/127
  - proyectos: 341/344/97/289
  - conocimientos: 16/233/339/272
  - gustos: 248/336/16/213
- 2026-11-17: pedido del usuario: **máximo 2 divisiones**. Se eliminó `.d3` de los 6 HTML y del CSS. Los ángulos de d1/d2 no cambiaron. Conocimientos perdió su división radial gris; sus fondos radiales quedan solo en el body.
- 2026-11-17: `fix3.txt` (al usuario no le gustaban los fondos):
  - Degradé **vertical**, brillante arriba y negro abajo, en todas las secciones.
  - Se quitaron las luces radiales `--rad1/--rad2` y el ángulo `--bg-angle`; en su lugar hay un único brillo radial arriba (`--glow`).
  - Las luces `.bg-blob` se movieron arriba.
  - Las divisiones se desvanecen hacia abajo con `mask-image`.
  - El loader también usa el degradé vertical.
  - Se borraron las variables `--split1..4`, que no se usaban.
- 2026-11-17: el usuario veía el degradé vertical solo en el loader. Las capturas mostraron que en las páginas lo tapaban las capas de encima. Cambios:
  - Se eliminó la viñeta radial.
  - Las manchas de luz bajaron de opacidad 0.45 a 0.22.
  - Las divisiones quedaron sin sombra oscura y con opacidad general 0.55.
  - El tono de arriba subió un nivel en azul y verde.
  - Los títulos `.page-header h1` tienen `drop-shadow`.
- **Verificación visual disponible:** Edge en `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe`. Usar `--headless=new --window-size=1280,800 --virtual-time-budget=6000 --screenshot=<scratchpad>/x.png file:///<ruta>/pagina.html` con `timeout 40`, porque a veces no termina solo. Con menos de ~5000 de budget la captura puede salir con el spinner.
- 2026-11-17: pedido del usuario: **se quitaron las divisiones** y cada fondo usa **3 o 4 colores** de la paleta en el degradé vertical.
  - Se eliminaron `.bg-divisions`, `.bg-division` y `.dN` de los HTML y el CSS.
  - Se eliminaron `aplicarAngulosFondo`, `generadorConSemilla` y `SEMILLA_FONDOS` de `main.js`.
  - El loader ahora usa el mismo degradé de 4 stops que el body.
  - Todo verificado con capturas de Edge.
- 2026-11-17: pedido del usuario: **texturas y formas en los fondos**.
  - Grano general más un patrón distinto por sección.
  - Formas geométricas fijas por sección (`FORMAS_FONDO`) que flotan apenas, se desvanecen hacia abajo y son sutiles (opacidad 0.22 a 0.3).
  - Verificado con capturas. La cruz de conocimientos se movió al margen porque se veía a través de una tarjeta.
