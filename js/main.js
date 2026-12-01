/* ==========================================================================
   Lógica común: spinner de carga, navegación y renderizado de cada sección.
   El contenido se toma de js/data.js
   ========================================================================== */

const SECCIONES = [
  { id: "bienvenido", nombre: "Bienvenido", href: "index.html", icono: "fa-solid fa-house" },
  { id: "conoceme", nombre: "Conóceme", href: "conoceme.html", icono: "fa-solid fa-user" },
  { id: "proyectos", nombre: "Proyectos digitales", href: "proyectos.html", icono: "fa-solid fa-laptop-code" },
  { id: "conocimientos", nombre: "Mis conocimientos", href: "conocimientos.html", icono: "fa-solid fa-brain" },
  { id: "gustos", nombre: "Mis gustos", href: "gustos.html", icono: "fa-solid fa-heart" },
];

const TIEMPO_CARGA_MS = 1500;

document.addEventListener("DOMContentLoaded", () => {
  const pagina = document.body.dataset.page;

  renderFormas();
  renderNav(pagina);
  renderFooter();

  const render = RENDERERS[pagina];
  if (render) render();

  // Spinner: visible 1.5 s al cargar cada pantalla
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("hidden");
    document.body.classList.add("ready");
  }, TIEMPO_CARGA_MS);
});

/* ---------- Fondo: formas geométricas ----------
   Composición FIJA por sección (se ve igual en cada carga).
   tipo: anillo | circulo | cuadrado | triangulo | cruz | puntos
   x, y: posición del centro en % de la pantalla (conviene y ≤ 70: abajo se desvanece)
   t: tamaño en vmin · r: giro en grados · acento: usa el color --accent del tema
   La clave es el tema (theme-proyectos lo comparten proyectos.html y proyecto.html). */

const FORMAS_FONDO = {
  bienvenido: [
    { tipo: "anillo", x: 84, y: 20, t: 34, acento: true },
    { tipo: "circulo", x: 12, y: 30, t: 22 },
    { tipo: "cuadrado", x: 68, y: 58, t: 8, r: 20 },
    { tipo: "triangulo", x: 22, y: 64, t: 10, r: -12, acento: true },
    { tipo: "cruz", x: 50, y: 14, t: 3 },
  ],
  conoceme: [
    { tipo: "anillo", x: 10, y: 16, t: 26 },
    { tipo: "anillo", x: 88, y: 42, t: 12, acento: true },
    { tipo: "circulo", x: 76, y: 12, t: 24, acento: true },
    { tipo: "cuadrado", x: 32, y: 50, t: 7, r: 35 },
    { tipo: "puntos", x: 86, y: 70, t: 14 },
  ],
  proyectos: [
    { tipo: "cuadrado", x: 86, y: 18, t: 20, r: 15 },
    { tipo: "cuadrado", x: 86, y: 18, t: 12, r: 40, acento: true },
    { tipo: "triangulo", x: 10, y: 26, t: 14 },
    { tipo: "cruz", x: 60, y: 42, t: 3, acento: true },
    { tipo: "puntos", x: 14, y: 66, t: 16 },
    { tipo: "anillo", x: 46, y: 8, t: 8 },
  ],
  conocimientos: [
    { tipo: "anillo", x: 14, y: 20, t: 30 },
    { tipo: "triangulo", x: 82, y: 24, t: 16, r: 180, acento: true },
    { tipo: "circulo", x: 90, y: 56, t: 16 },
    { tipo: "cruz", x: 4, y: 48, t: 4, acento: true },
    { tipo: "cuadrado", x: 60, y: 10, t: 6, r: 45 },
  ],
  gustos: [
    { tipo: "circulo", x: 14, y: 20, t: 24, acento: true },
    { tipo: "anillo", x: 86, y: 26, t: 22 },
    { tipo: "anillo", x: 86, y: 26, t: 13, acento: true },
    { tipo: "triangulo", x: 70, y: 62, t: 8, r: 25 },
    { tipo: "cruz", x: 26, y: 52, t: 3 },
    { tipo: "puntos", x: 48, y: 70, t: 12 },
  ],
};

const SVG_TRIANGULO =
  '<svg viewBox="0 0 100 100"><polygon points="50,6 95,90 5,90" fill="none" ' +
  'stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';

function renderFormas() {
  const capa = document.getElementById("bg-shapes");
  if (!capa) return;
  const tema = ([...document.body.classList].find((c) => c.startsWith("theme-")) || "").replace("theme-", "");
  const formas = FORMAS_FONDO[tema] || [];

  capa.innerHTML = formas
    .map((f, i) => {
      const estilo = [
        `left:${f.x}%`, `top:${f.y}%`,
        `width:${f.t}vmin`, `height:${f.t}vmin`,
        `rotate:${f.r || 0}deg`,
        `animation-delay:${-i * 3}s`,
      ].join(";");
      const interior = f.tipo === "triangulo" ? SVG_TRIANGULO : "";
      return `<span class="forma forma-${f.tipo}${f.acento ? " acento" : ""}" style="${estilo}">${interior}</span>`;
    })
    .join("");
}

/* ---------- Navegación y pie ---------- */

function renderNav(pagina) {
  const header = document.getElementById("site-nav");
  if (!header) return;
  const activa = pagina === "proyecto" ? "proyectos" : pagina;

  header.className = "nav";
  header.innerHTML = `
    <a class="nav-brand" href="index.html">
      <span class="nav-logo">${iniciales(PERFIL.nombre)}</span>
      <span>${PERFIL.nombre}</span>
    </a>
    <button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false">
      <i class="fa-solid fa-bars"></i>
    </button>
    <nav class="nav-links">
      ${SECCIONES.map(
        (s) => `<a href="${s.href}" class="${s.id === activa ? "active" : ""}">
                  <i class="${s.icono}"></i> ${s.nombre}
                </a>`
      ).join("")}
    </nav>`;

  const toggle = header.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const abierto = header.classList.toggle("open");
    toggle.setAttribute("aria-expanded", abierto);
  });
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.className = "footer";
  footer.innerHTML = `
    <div class="footer-links">
      ${PERFIL.github ? `<a href="${PERFIL.github}" target="_blank" rel="noopener" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>` : ""}
      ${PERFIL.linkedin ? `<a href="${PERFIL.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>` : ""}
      ${PERFIL.email ? `<a href="mailto:${PERFIL.email}" aria-label="Correo"><i class="fa-solid fa-envelope"></i></a>` : ""}
    </div>
    <p>© ${new Date().getFullYear()} ${PERFIL.nombre}</p>`;
}

/* ---------- Secciones ---------- */

const RENDERERS = {
  bienvenido() {
    const curioso = PERFIL.datosCuriosos[Math.floor(Math.random() * PERFIL.datosCuriosos.length)];
    setHTML("content", `
      <section class="hero">
        <div class="hero-text">
          <p class="eyebrow">${PERFIL.titulo}</p>
          <h1>${PERFIL.saludo}</h1>
          <p class="lead">${PERFIL.mensajeBienvenida}</p>
          <p>${PERFIL.presentacionCorta}</p>
          <div class="fun-fact glass">
            <i class="fa-solid fa-dice"></i>
            <div><strong>Dato curioso:</strong> <span id="fun-fact-text">${curioso}</span></div>
            <button class="icon-btn" id="otro-dato" aria-label="Otro dato curioso"><i class="fa-solid fa-rotate"></i></button>
          </div>
          <div class="actions">
            <a class="btn btn-primary" href="conoceme.html">Conóceme <i class="fa-solid fa-arrow-right"></i></a>
            <a class="btn btn-ghost" href="proyectos.html">Ver proyectos</a>
          </div>
        </div>
        <div class="hero-photo">
          <div class="photo-ring">
            <img src="${PERFIL.fotoPrincipal}" alt="Foto de ${PERFIL.nombre}">
          </div>
        </div>
      </section>`);

    let indice = PERFIL.datosCuriosos.indexOf(curioso);
    document.getElementById("otro-dato").addEventListener("click", () => {
      indice = (indice + 1) % PERFIL.datosCuriosos.length;
      document.getElementById("fun-fact-text").textContent = PERFIL.datosCuriosos[indice];
    });
  },

  conoceme() {
    setHTML("content", `
      ${encabezado("Conóceme", "Quién soy, de dónde vengo y qué he hecho hasta ahora.")}

      <section class="grid-2">
        <article class="glass card-pad">
          <h2><i class="fa-solid fa-user"></i> Quién soy</h2>
          ${PERFIL.sobreMi.map((p) => `<p>${p}</p>`).join("")}
          <ul class="data-list">
            ${PERFIL.datos.map((d) => `
              <li><i class="${d.icono}"></i><span>${d.etiqueta}</span><strong>${d.valor}</strong></li>`).join("")}
          </ul>
        </article>
        <div class="gallery">
          ${PERFIL.fotos.map((f) => `
            <figure class="gallery-item"><img src="${f.src}" alt="${f.alt}" loading="lazy"></figure>`).join("")}
        </div>
      </section>

      <section class="grid-2">
        <article class="glass card-pad">
          <h2><i class="fa-solid fa-graduation-cap"></i> Formación</h2>
          ${timeline(PERFIL.formacion.map((f) => ({ titulo: f.titulo, sub: f.institucion, periodo: f.periodo, texto: f.descripcion })))}
        </article>
        <article class="glass card-pad">
          <h2><i class="fa-solid fa-briefcase"></i> Experiencia laboral</h2>
          ${timeline(PERFIL.experiencia.map((e) => ({ titulo: e.puesto, sub: e.empresa, periodo: e.periodo, texto: e.descripcion })))}
        </article>
      </section>`);
  },

  proyectos() {
    setHTML("content", `
      ${encabezado("Proyectos digitales", "Algunas cosas que construí. Seleccioná una para ver todos los detalles.")}
      <section class="cards">
        ${PROYECTOS.map((p) => `
          <a class="project-card glass" href="proyecto.html?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener">
            <div class="project-img"><img src="${p.imagen}" alt="${p.titulo}" loading="lazy"></div>
            <div class="project-body">
              <h3>${p.titulo}</h3>
              <p>${p.resumen}</p>
              <span class="more">Ver detalle <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
            </div>
          </a>`).join("")}
      </section>`);
  },

  proyecto() {
    const id = new URLSearchParams(location.search).get("id");
    const p = PROYECTOS.find((x) => x.id === id);

    if (!p) {
      setHTML("content", `
        <section class="glass card-pad center">
          <h1>Proyecto no encontrado 🕵️</h1>
          <p>Parece que este proyecto se fue de vacaciones.</p>
          <a class="btn btn-primary" href="proyectos.html">Volver a proyectos</a>
        </section>`);
      return;
    }

    document.title = `${p.titulo} | ${PERFIL.nombre}`;
    setHTML("content", `
      <a class="back-link" href="proyectos.html"><i class="fa-solid fa-arrow-left"></i> Todos los proyectos</a>
      <article class="project-detail glass">
        <div class="project-detail-img"><img src="${p.imagen}" alt="${p.titulo}"></div>
        <div class="card-pad">
          <h1>${p.titulo}</h1>
          <div class="meta">
            ${p.fecha ? `<span><i class="fa-regular fa-calendar"></i> ${p.fecha}</span>` : ""}
            ${p.rol ? `<span><i class="fa-solid fa-user-gear"></i> ${p.rol}</span>` : ""}
          </div>
          ${p.descripcion.map((d) => `<p>${d}</p>`).join("")}
          <div class="chips">${p.tecnologias.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
          <div class="actions">
            ${p.repositorio ? `<a class="btn btn-ghost" href="${p.repositorio}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Repositorio</a>` : ""}
            ${p.web ? `<a class="btn btn-primary" href="${p.web}" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> Visitar sitio</a>` : ""}
          </div>
        </div>
      </article>`);
  },

  conocimientos() {
    const categorias = [...new Set(HABILIDADES.map((h) => h.categoria))];
    setHTML("content", `
      ${encabezado("Mis conocimientos", "Lenguajes, herramientas y disciplinas con las que trabajo.")}
      ${categorias.map((cat) => `
        <section class="skill-group">
          <h2>${cat}</h2>
          <div class="skills">
            ${HABILIDADES.filter((h) => h.categoria === cat).map((h) => `
              <div class="skill glass">
                <i class="${h.icono}"></i>
                <span>${h.nombre}</span>
              </div>`).join("")}
          </div>
        </section>`).join("")}`);
  },

  gustos() {
    const bloque = (titulo, icono, items) => `
      <section class="likes-group">
        <h2><i class="${icono}"></i> ${titulo}</h2>
        <div class="likes">
          ${items.map((g) => `
            <article class="like glass">
              <i class="${g.icono}"></i>
              <h3>${g.nombre}</h3>
              <p>${g.detalle}</p>
            </article>`).join("")}
        </div>
      </section>`;

    setHTML("content", `
      ${encabezado("Mis gustos", "Lo que hago cuando no estoy frente al código (y a veces también cuando sí).")}
      ${bloque("Música", "fa-solid fa-music", GUSTOS.musica)}
      ${bloque("Otras actividades", "fa-solid fa-person-hiking", GUSTOS.actividades)}
      ${bloque("Me gustaría compartir", "fa-solid fa-share-nodes", GUSTOS.compartir)}`);
  },
};

/* ---------- Utilidades ---------- */

function setHTML(id, html) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
}

function encabezado(titulo, subtitulo) {
  return `<header class="page-header"><h1>${titulo}</h1><p>${subtitulo}</p></header>`;
}

function timeline(items) {
  return `<ol class="timeline">
    ${items.map((i) => `
      <li>
        <span class="period">${i.periodo}</span>
        <h3>${i.titulo}</h3>
        <p class="sub">${i.sub}</p>
        <p>${i.texto}</p>
      </li>`).join("")}
  </ol>`;
}

function iniciales(nombre) {
  return nombre.split(" ").filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join("");
}
