import "./style.css";
import { initReveal } from "./reveal";
import { initTheme } from "./theme";
import { initScrollUI } from "./scroll-ui";
import proyectos from "virtual:proyectos";
import { renderTarjeta } from "./proyectos-ui";

document.querySelector("#app").innerHTML = /* HTML */ `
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
      <a class="nav-button" href="#proyectos">Proyectos</a>
      <a class="nav-button" href="#servicios">Servicios</a>
      <a class="nav-button" href="#sobre-mi">Sobre mí</a>
      <a class="nav-button" href="#contacto">Contacto</a>
    </nav>
  </header>

  <main>
    <section class="hero">
      <div class="hero-content">
        <h1 data-animate>
          <span class="hero-line">Diseño web en Menorca:</span>
          <span class="hero-line">páginas claras, modernas y profesionales.</span>
        </h1>
        <p class="hero-text" data-animate style="--delay: 150ms">
          Diseño y desarrollo de páginas web para pequeñas empresas y
          profesionales de Menorca y de toda España que quieren mejorar su
          presencia digital.
        </p>

        <div class="hero-actions" data-animate style="--delay: 300ms">
          <a class="button button-primary" href="#contacto">Hablemos</a>
          <a class="button button-secondary" href="#proyectos">Ver proyectos</a>
        </div>

        <a
          class="hero-badge"
          href="#contacto"
          data-animate
          style="--delay: 450ms"
        >
          <span class="hero-badge-dot" aria-hidden="true"></span>
          Disponible para nuevos proyectos
        </a>
      </div>
    </section>

    <div class="section-line" data-animate aria-hidden="true"></div>

    <section id="proyectos" class="section projects-section" data-animate>
      <p class="eyebrow">Trabajos realizados</p>
      <h2>Proyectos web</h2>

      <div class="projects-grid" data-stagger>
        ${proyectos.map(renderTarjeta).join("")}
      </div>
    </section>

    <section id="servicios" class="section" data-animate>
      <p class="eyebrow">Diseño y desarrollo</p>
      <h2>Servicios de diseño y desarrollo web</h2>

      <div class="services-grid" data-stagger>
        <a
          class="service-card"
          data-animate
          href="/paginas-web/"
          aria-label="Ver el servicio de páginas web"
        >
          <!-- Tarjeta Páginas web -->
          <img
            src="/imagenes/servicios/servicio-paginas-web.webp"
            alt="Vista de una página web en ordenador y móvil"
            loading="lazy"
          />
          <h3>Páginas web</h3>
          <p>
            Diseño y desarrollo de páginas web para negocios, profesionales y
            proyectos que necesitan presentar lo que hacen con claridad.
            Organizo el contenido, cuido la experiencia en móvil y ordenador y
            preparo la web para su publicación.
          </p>
          <span class="service-link">Ver servicio →</span>
        </a>

        <a
          class="service-card"
          data-animate
          href="/aplicaciones-web/"
          aria-label="Ver el servicio de aplicaciones web"
        >
          <!-- Tarjeta Aplicaciones web -->
          <img
            src="/imagenes/servicios/servicio-aplicaciones-web.webp"
            alt="Panel de una aplicación web con gráficos y controles"
            loading="lazy"
          />
          <h3>Aplicaciones web</h3>
          <p>
            Desarrollo herramientas web para necesidades concretas, como
            gestionar reservas o registrar estadísticas. Trabajo tanto la
            interfaz como las funcionalidades para que la aplicación resulte
            útil y fácil de manejar.
          </p>
          <span class="service-link">Ver servicio →</span>
        </a>
      </div>
    </section>

    <section id="sobre-mi" class="section about-section" data-animate>
      <p class="eyebrow">Mi enfoque</p>
      <div class="about-grid">
        <div class="about-text">
          <h2>Diseño y desarrollo con atención al detalle</h2>

          <div class="about-content">
            <p>
              Soy Alessandro Biliato y trabajo desde Ciutadella de Menorca.
              Diseño y desarrollo páginas web y aplicaciones pensadas para ser
              claras, útiles y fáciles de usar, tanto para negocios de la isla
              como para clientes de toda España.
            </p>

            <p>
              Me gusta entender cada proyecto, organizar sus contenidos y
              convertir una idea en una experiencia web útil y fácil de
              utilizar.
            </p>
          </div>
        </div>

        <div
          id="lanyard"
          class="about-lanyard"
          role="img"
          aria-label="Foto de Alessandro Biliato en una tarjeta identificativa colgada de una cinta"
        ></div>
      </div>
    </section>

    <section id="contacto" class="section contact-section" data-animate>
      <p class="eyebrow">Contacto</p>

      <div class="contact-layout">
        <div class="contact-intro">
          <div class="contact-option">
            <h2>¿Tienes un proyecto en mente?</h2>

            <p>
              Cuéntame qué necesitas y hablamos sobre cómo convertirlo en una
              experiencia web clara, útil y profesional.
            </p>
          </div>
        </div>

        <form class="contact-form" name="contacto" method="POST">
          <input type="hidden" name="form-name" value="contacto" />

          <label for="contacto-nombre">
            Nombre
            <input
              id="contacto-nombre"
              type="text"
              name="nombre"
              autocomplete="name"
              required
            />
          </label>

          <label for="contacto-email">
            Correo electrónico
            <input
              id="contacto-email"
              type="email"
              name="email"
              autocomplete="email"
              required
            />
          </label>

          <label class="contact-form-message" for="contacto-mensaje">
            Cuéntame sobre tu proyecto
            <textarea
              id="contacto-mensaje"
              name="mensaje"
              rows="6"
              required
            ></textarea>
          </label>

          <button class="button button-primary" type="submit">
            Enviar mensaje
          </button>
          <p class="contact-feedback" role="status" aria-live="polite"></p>

          <p class="contact-privacy">
            Alessandro Biliato utilizará tu nombre, correo electrónico y mensaje
            únicamente para responder a tu consulta sobre un proyecto. La base
            jurídica es atender tu solicitud previa a una posible contratación.
            El formulario se gestiona mediante Netlify y las respuestas por
            Gmail. Si no iniciamos un proyecto, eliminaré la consulta tras 12
            meses. Puedes ejercer tus derechos escribiendo a
            <a href="mailto:alesbiliatostudio@gmail.com"
              >alesbiliatostudio@gmail.com</a
            >. <a href="/privacidad.html">Más información sobre privacidad</a>.
          </p>
        </form>
        <div class="contact-option contact-questionnaire">
          <h3>¿Ya sabes qué tipo de proyecto necesitas?</h3>

          <p>
            Completa este breve cuestionario para contarme los detalles y poder
            preparar una estimación más ajustada.
          </p>

          <a class="link-discreto" href="/cuestionario/">
            Completar cuestionario →
          </a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>© ${new Date().getFullYear()} Ales Biliato</p>
    <a href="/privacidad.html">Privacidad</a>
    <a class="back-to-top" href="#app" aria-label="Volver arriba">↑</a>
  </footer>
`;

initReveal();

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

initTheme();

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

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

initScrollUI();

// Tarjeta colgante de "Mi enfoque": three.js pesa bastante, así que solo se
// descarga cuando el usuario se acerca a esa sección.
const lanyardBox = document.querySelector("#lanyard");

// (No se monta en navegadores automatizados, como el del prerender del build)
if (lanyardBox && "IntersectionObserver" in window && !navigator.webdriver) {
  const movil = window.matchMedia("(max-width: 700px)");
  let mountLanyard = null;
  let desmontar = null;

  // En escritorio el lienzo cubre toda la sección y la tarjeta cuelga a la
  // derecha; en móvil ocupa solo su bloque, centrada.
  const montar = () => {
    desmontar?.();
    desmontar = mountLanyard(lanyardBox, {
      frontImage: "/imagenes/sobre-mi/tarjeta-frontal.webp",
      backImage: "/imagenes/sobre-mi/tarjeta-trasera.webp",
      imageFit: "cover",
      cardColor: "#ffffff",
      orientation: "portrait",
      finish: "glossy",
      cornerRadius: 0.3,
      size: movil.matches ? 0.534 : 0.5, // (móvil: 0,6 × 520 / 584, para mantener el tamaño de la tarjeta)
      anchor: movil.matches ? "center" : "right",
      strapLength: 0.5,
      strapColor: "#111111",
      strapWidth: 0.65,
      metal: "silver",
      gravity: 1,
      damping: 0.5,
      elasticity: 0.5,
      breeze: 0.5,
      interactive: true,
      intro: true,
    });
  };

  const lanyardObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      lanyardObserver.disconnect();
      import("./lanyard").then((modulo) => {
        mountLanyard = modulo.mountLanyard;
        montar();
        movil.addEventListener("change", montar);
      });
    },
    { rootMargin: "400px" },
  );
  lanyardObserver.observe(lanyardBox);
}

const contactForm = document.querySelector(".contact-form");
const contactFeedback = document.querySelector(".contact-feedback");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (import.meta.env.DEV) {
    contactFeedback.textContent =
      "Podrás enviar el formulario cuando la web esté publicada.";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Enviando...";
  contactFeedback.textContent = "";

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(contactForm)).toString(),
    });

    if (!response.ok) {
      throw new Error("No se pudo enviar el formulario");
    }

    contactForm.reset();
    contactFeedback.textContent =
      "Mensaje enviado. Gracias por escribir, te responderé pronto.";
  } catch {
    contactFeedback.textContent =
      "No se pudo enviar el mensaje. Inténtalo de nuevo.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Enviar mensaje";
  }
});
