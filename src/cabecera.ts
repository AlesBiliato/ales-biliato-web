// Cabecera única de todas las páginas: logo + menú, sin botón.
// En la portada los enlaces son anclas ("#proyectos"); en el resto llevan a
// la portada ("/#proyectos").
export function renderCabecera(enPortada = false): string {
  const base = enPortada ? "" : "/";
  return /* HTML */ `
    <header class="site-header">
      <a class="brand" href="/" aria-label="Ales Biliato, inicio">
        <img
          src="/logos/ales-biliato-logo-horizontal.webp"
          alt="Ales Biliato"
          width="600"
          height="240"
        />
      </a>

      <button
        class="menu-toggle"
        type="button"
        aria-label="Abrir menú"
        aria-controls="main-nav"
        aria-expanded="false"
      >
        ☰
      </button>

      <nav class="main-nav" id="main-nav">
        <a class="nav-button" href="${base}#proyectos">Proyectos</a>
        <a class="nav-button" href="${base}#servicios">Servicios</a>
        <a class="nav-button" href="${base}#sobre-mi">Sobre mí</a>
        <a class="nav-button" href="${base}#contacto">Contacto</a>
      </nav>
    </header>
  `;
}
