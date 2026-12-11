import "./style.css";
import "./paginas-web.css";
import { initReveal } from "./reveal";
import { initTheme } from "./theme";
import { initScrollUI } from "./scroll-ui";

initTheme();

function getRequiredElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`No se ha encontrado el elemento: ${selector}`);
  }

  return element;
}

const app = getRequiredElement<HTMLDivElement>("#servicio-app");

app.innerHTML = /* HTML */ `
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
      <a class="nav-button" href="/#proyectos">Proyectos</a>
      <a class="nav-button" href="/#servicios">Servicios</a>
      <a class="nav-button" href="/#sobre-mi">Sobre mí</a>
      <a class="nav-button" href="/#contacto">Contacto</a>
    </nav>
  </header>

  <main>
    <section class="service-hero">
      <div class="service-hero-content">
        <p class="eyebrow" data-animate>Diseño y desarrollo web</p>

        <h1 data-animate style="--delay: 100ms">
          Una página web profesional para presentar tu negocio con claridad
        </h1>

        <p class="service-hero-text" data-animate style="--delay: 200ms">
          Diseño y desarrollo de páginas web desde Ciutadella de Menorca
          para pequeñas empresas y profesionales que necesitan explicar lo que hacen, transmitir
          confianza y facilitar que nuevos clientes contacten con ellos.
        </p>

        <div class="hero-actions" data-animate style="--delay: 300ms">
          <a class="button button-primary" href="/#contacto">
            Cuéntame tu proyecto
          </a>

          <a class="button button-secondary" href="#que-incluye">
            Ver qué incluye
          </a>
        </div>
      </div>

      <div class="service-hero-visual" data-animate style="--delay: 200ms">
        <img
          src="/imagenes/servicios/servicio-paginas-web.webp"
          alt="Página web adaptada a ordenador y teléfono móvil"
        />
      </div>
    </section>

    <section class="section service-introduction" data-animate>
      <p class="eyebrow">Una herramienta para tu negocio</p>

      <div class="service-introduction-grid">
        <h2>
          Tu web debe ayudar a entender quién eres, qué ofreces y cómo
          contactar
        </h2>

        <div>
          <p>
            Una página web no debería ser únicamente una presentación bonita.
            Debe organizar la información de forma clara, responder a las dudas
            de tus posibles clientes y conducirlos hacia una acción concreta.
          </p>

          <p>
            Trabajo cada proyecto desde el contenido, el diseño y el desarrollo
            para crear una web coherente con el negocio, fácil de utilizar y
            preparada para funcionar correctamente en móvil y ordenador.
          </p>
        </div>
      </div>
    </section>

    <section id="que-incluye" class="section service-includes" data-animate>
      <p class="eyebrow">Qué incluye</p>
      <h2>Todo lo necesario para publicar una web profesional</h2>

      <div class="service-feature-grid" data-stagger>
        <article class="service-feature" data-animate>
          <p class="service-feature-number">01</p>
          <h3>Estructura y contenidos</h3>
          <p>
            Organizamos las secciones y la información para que tus servicios se
            entiendan con facilidad y cada página tenga un objetivo claro.
          </p>
        </article>

        <article class="service-feature" data-animate>
          <p class="service-feature-number">02</p>
          <h3>Diseño adaptado al negocio</h3>
          <p>
            Creo una interfaz visual coherente con tu identidad, evitando
            plantillas genéricas que podrían pertenecer a cualquier empresa.
          </p>
        </article>

        <article class="service-feature" data-animate>
          <p class="service-feature-number">03</p>
          <h3>Adaptación a móviles</h3>
          <p>
            La web se diseña para que el contenido, la navegación y los
            formularios funcionen correctamente en todos los tamaños de
            pantalla.
          </p>
        </article>

        <article class="service-feature" data-animate>
          <p class="service-feature-number">04</p>
          <h3>Desarrollo y rendimiento</h3>
          <p>
            Desarrollo una web ligera y cuidada técnicamente para ofrecer una
            experiencia rápida, estable y sencilla de mantener.
          </p>
        </article>

        <article class="service-feature" data-animate>
          <p class="service-feature-number">05</p>
          <h3>Formulario de contacto</h3>
          <p>
            Preparo un canal claro para que las personas interesadas puedan
            explicar qué necesitan y ponerse en contacto contigo.
          </p>
        </article>

        <article class="service-feature" data-animate>
          <p class="service-feature-number">06</p>
          <h3>Base técnica para Google</h3>
          <p>
            Configuro títulos, descripciones, estructura semántica e indexación
            para que los buscadores puedan comprender correctamente la web.
          </p>
        </article>
      </div>
    </section>

    <section class="section service-audience" data-animate>
      <p class="eyebrow">Para quién es</p>
      <h2>Una solución pensada para negocios que necesitan avanzar</h2>

      <div class="service-audience-grid" data-stagger>
        <article data-animate>
          <h3>Empresas sin página web</h3>
          <p>
            Para negocios que necesitan empezar a tener una presencia digital
            profesional y explicar claramente sus servicios.
          </p>
        </article>

        <article data-animate>
          <h3>Profesionales independientes</h3>
          <p>
            Para quienes necesitan presentar su experiencia, mostrar su trabajo
            y facilitar que nuevos clientes contacten.
          </p>
        </article>

        <article data-animate>
          <h3>Webs que se han quedado atrás</h3>
          <p>
            Para proyectos con una web antigua, poco clara o difícil de utilizar
            desde un teléfono móvil.
          </p>
        </article>
      </div>
    </section>

    <section class="section service-process" data-animate>
      <p class="eyebrow">Cómo trabajamos</p>
      <h2>Un proceso claro, de la primera conversación a la publicación</h2>

      <div class="service-process-grid" data-stagger>
        <article data-animate>
          <p class="service-step-label">Semana 1</p>
          <h3>Primera conversación</h3>
          <p>Hablamos, en persona en Ciutadella o por videollamada, sobre tu negocio, tus clientes y qué necesitas que haga tu web.</p>
        </article>

        <article data-animate>
          <p class="service-step-label">Semana 1–2</p>
          <h3>Estructura y diseño</h3>
          <p>Organizamos los contenidos y diseño cada sección para que la web se entienda a primera vista.</p>
        </article>

        <article data-animate>
          <p class="service-step-label">Semana 2–3</p>
          <h3>Desarrollo</h3>
          <p>Construyo la web para que cargue rápido y se vea bien en móvil y en ordenador.</p>
        </article>

        <article data-animate>
          <p class="service-step-label">Semana 3</p>
          <h3>Revisión y publicación</h3>
          <p>Revisamos juntos el resultado, ajustamos lo necesario y publicamos la web.</p>
        </article>
      </div>
    </section>

    <section class="section service-project" data-animate>
      <div class="service-project-content">
        <p class="eyebrow">Proyecto relacionado</p>
        <h2>Campus Camila Hiruela</h2>

        <p>
          Una web multipágina creada para presentar un campus deportivo,
          organizar toda la información del evento y facilitar el proceso de
          inscripción de los participantes.
        </p>

        <a
          class="button button-secondary"
          href="https://campuscamilahiruela.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visitar el proyecto
        </a>
      </div>

      <img
        src="/imagenes/campus-camila-hiruela/mockup-responsive-dispositivos-real.webp"
        alt="Web del Campus Camila Hiruela mostrada en tablets y teléfono móvil"
        width="1200"
        height="900"
        loading="lazy"
      />
    </section>

    <section class="section service-faq" data-animate>
      <p class="eyebrow">Preguntas frecuentes</p>
      <h2>Lo que suelen preguntarme antes de empezar</h2>

      <div class="service-faq-list">
        <details class="service-faq-item">
          <summary>¿Cuánto se tarda en tener lista mi web?</summary>
          <p>Un proyecto habitual se completa en unas 3 semanas. El tiempo exacto depende del tamaño de la web y de lo rápido que podamos cerrar los contenidos.</p>
        </details>

        <details class="service-faq-item">
          <summary>¿Trabajas con negocios de Menorca?</summary>
          <p>Sí. Trabajo desde Ciutadella de Menorca: puedo reunirme en persona con negocios y profesionales de la isla y trabajar en remoto, por videollamada, con clientes de toda España.</p>
        </details>

        <details class="service-faq-item">
          <summary>¿Cuánto cuesta una página web?</summary>
          <p>El coste depende de lo que necesite cada proyecto. Cuéntame qué buscas y lo revisamos juntos.</p>
        </details>

        <details class="service-faq-item">
          <summary>¿Mi web se verá bien en el móvil?</summary>
          <p>Sí. Cada web se diseña y se prueba para que funcione correctamente tanto en teléfono móvil como en ordenador.</p>
        </details>

        <details class="service-faq-item">
          <summary>¿Mi web aparecerá en Google?</summary>
          <p>La web se entrega con una base técnica pensada para Google: títulos, descripciones y una estructura clara. Aparecer en buenas posiciones depende además de los contenidos y de la competencia, y nadie puede garantizar un puesto concreto.</p>
        </details>
      </div>
    </section>

    <section class="section service-cta" data-animate>
      <p class="eyebrow">Hablemos</p>
      <h2>¿Necesitas una página web para tu negocio?</h2>

      <p>
        Cuéntame qué haces, qué necesitas y en qué punto se encuentra tu
        proyecto. Revisaremos juntos cuál puede ser la mejor solución.
      </p>

      <a class="button button-primary" href="/#contacto">
        Cuéntame tu proyecto
      </a>
    </section>
  </main>

  <footer class="site-footer">
    <p>© ${new Date().getFullYear()} Ales Biliato</p>
    <a href="/privacidad.html">Privacidad</a>
    <a class="back-to-top" href="#servicio-app" aria-label="Volver arriba">↑</a>
  </footer>
`;

initReveal();
initScrollUI();

const menuToggle = getRequiredElement<HTMLButtonElement>(".menu-toggle");

const mainNav = getRequiredElement<HTMLElement>(".main-nav");

function closeMenu() {
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  menuToggle.textContent = "☰";
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});
