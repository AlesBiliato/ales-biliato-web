# Guía de diseño web — Alessandro

> Guía base para cualquier proyecto nuevo (propio o de cliente).
> Cómo usarla:
> 1. Copia este archivo a la raíz del proyecto.
> 2. Renómbralo según el agente: `CLAUDE.md` (Claude Code), `AGENTS.md` (Codex) o el archivo de reglas de Antigravity.
> 3. Rellena la **Parte 2 (sistema del proyecto)** antes de pedir nada a la IA.
> 4. Trabaja siguiendo la **Parte 3 (método)**, un cambio cada vez.

---

## Instrucciones para el agente de IA

- Usa **solo** el sistema definido en la Parte 2: colores, letras, tamaños, espacios y piezas. No inventes valores nuevos.
- Si algo no encaja con el sistema, **avísame** en vez de saltártelo.
- Haz **un solo tipo de cambio cada vez** (orden, color, letras, aire o piezas) y espera a que lo revise antes de seguir.
- Antes de cambiar nada, explícame el plan. Estoy aprendiendo y quiero entender cada paso.
- No cambies textos ni contenido salvo que te lo pida.
- Todo debe funcionar bien en móvil, ser accesible y no empeorar la velocidad de la web.

---

## Parte 1 — Las reglas (el curso resumido)

### 0. Entrenar el ojo (antes de tocar nada)

Mira la web como un desconocido y aplica estas tres pruebas:

- **Ojos entornados:** desenfoca la vista. Lo que sobrevive es lo que alguien ve en 2 segundos. ¿Es lo que tú querías?
- **Blanco y negro:** quita el color mentalmente (o con un filtro). ¿Se sigue entendiendo el orden?
- **Los cinco fallos:** apunta una línea por cada uno:
  1. Todo grita a la vez, nada destaca.
  2. Colores sin criterio (efecto semáforo).
  3. Letras puestas de cualquier manera.
  4. Todo apretujado, sin aire.
  5. Cada cosa va por su lado (sin sistema).

### 1. Que una sola cosa mande (jerarquía)

- **Un solo jefe por pantalla.** Pregunta clave: *si solo se llevaran una cosa de esta pantalla, ¿cuál sería?*
- Hazlo destacar combinando, sin exagerar: **tamaño + grosor (negrita) + color/contraste**.
- **Baja el volumen del resto:** texto de apoyo más pequeño y más gris. Muchas veces basta con esto.
- **Un botón principal por pantalla**, con color. Los secundarios, discretos (borde o texto).
- Nunca uses la jerarquía para esconder precios, condiciones o cómo darse de baja.
- **Junta lo que va junto:** la distancia explica qué va con qué. Un título encima de un grupo es su etiqueta.
- **Menos palabras:** di lo mismo con la mitad ("Quedan 12", no "Existencias disponibles: 12").
- El ojo lee en **Z** (páginas con poco texto: el botón importante abajo a la derecha del recorrido) o en **F** (mucho texto: lo importante al principio de cada bloque).

### 2. El color

- **Pocos colores:** un neutro de fondo, un color de marca y, si hace falta, colores de aviso.
- **Regla 60-30-10:** 60 % neutro de fondo, 30 % color de apoyo, 10 % color fuerte.
- **El color fuerte, solo para el jefe** (normalmente el botón principal).
- Elige según la sensación: **cálidos** (rojo, naranja, amarillo) = energía y cercanía; **fríos** (azul, verde, morado) = calma y confianza.
- **Avisos:** rojo = error/peligro, verde = correcto, amarillo = atención. Siempre acompañados de **texto o icono**, nunca solo color (hay gente que no distingue rojo y verde).
- **Nada de negro puro (#000) ni blanco puro (#FFF):** usa un gris muy oscuro y un blanco con un toque.
- **Grises con intención:** añade una pizca de azul (frío, tecnológico) o de naranja (cálido, cercano).
- **Contraste sagrado:** el texto se tiene que leer sin esfuerzo. Mínimo **4.5:1** para texto normal y **3:1** para texto grande (WCAG AA).
- Prueba final: **"la prueba de la abuela"**, el móvil al sol con alguien mayor.

### 3. Las letras

- **Nunca la letra por defecto** (Arial, Times New Roman, Calibri, Verdana).
- **Una sola familia** para todo (lo más seguro) o **dos muy distintas** (una con remates para títulos + una de palo seco para texto). **Nunca dos parecidas.**
- La personalidad cuenta: **con remates** = serio y clásico; **palo seco** = limpio y moderno; **redondeadas** = cercano; **especiales** = solo toques pequeños.
- **Lectura cómoda:**
  - Texto normal: **16–18 px** como mínimo.
  - Largo de línea: **10–15 palabras** (unos **60–75 caracteres**, `max-width: 65ch`).
  - Interlineado: **1.5–1.7** en el texto normal; algo menos (1.1–1.3) en títulos grandes.
- **Escalera de tamaños:** 3 o 4 tamaños, con **saltos claros**, repetidos siempre igual.
- Nada de párrafos en **MAYÚSCULAS**. **Negrita** solo para lo importante.
- **Logo de letras:** el nombre bien escrito con una buena letra ya es un logo. Siempre en **SVG**.

### 4. El aire (espaciado)

- El espacio **no sobra: es un ingrediente**. El hueco vacío es lo que hace que algo parezca cuidado y caro.
- **Pásate de espacio primero y luego quita.** Casi todo el mundo se queda corto.
- **Regla del 8:** todos los huecos en múltiplos de 8 → `8, 16, 24, 32, 48, 64, 96`. Para ajustes finos, múltiplos de 4.
- **Dentro menos que fuera:** poco espacio dentro de un grupo, mucho entre grupos.
  - Dentro de un grupo: 8–16.
  - Entre secciones: 48–64 o más.
- **En móvil, el espacio grande se reduce más o menos a la mitad** (64 → 32).
- **La línea invisible:** todo alineado sobre el mismo borde izquierdo.
- **Deja de centrarlo todo:** alinea a la izquierda. Centrado solo para titulares cortos, a propósito.
- Las leyes del ojo (Gestalt): **proximidad** (lo cercano va junto), **semejanza** (lo parecido va junto: botones del mismo tipo, idénticos), **región común** (lo que comparte tarjeta o fondo va junto).

### 5. El sistema (las normas de la casa)

- **Decide una vez y deja de decidir.** Menos opciones = más rapidez y coherencia.
- **Ponle nombre a cada decisión** y usa el nombre, nunca el valor suelto (`--color-principal`, no `#FF5A1F` pegado en 50 sitios).
- **Nombra por el papel, no por el aspecto:** "botón principal", no "botón naranja". Así, si cambias el color, toda la web cambia sola.
- **Construye con piezas, no con páginas:** botón, tarjeta, cabecera, sección… definidas una vez y reutilizadas (en React, componentes).
- **Caza incoherencias:** tres azules casi iguales o cuatro botones casi iguales → déjalos en uno.
- **Empieza pequeño:** no hace falta un sistema gigante el primer día.

---

## Parte 2 — El sistema de este proyecto

**Proyecto:** Ales Biliato Studio (alesbiliato.com)
**Cliente / objetivo:** Web propia de Alessandro Biliato, diseñador y desarrollador web en Ciutadella de Menorca. Su objetivo es que pequeñas empresas y profesionales de Menorca y de toda España le escriban para encargarle una web o una aplicación.
**Sensación que debe transmitir:** profesional y cercana. El azul oscuro de la marca aporta la parte profesional (confianza) y el ámbar del sol aporta la parte cercana (calidez).

### Jefe de cada pantalla

| Pantalla | El jefe es |
|---|---|
| Portada | Titular + botón principal "Hablemos" (lleva a contacto). "Ver proyectos" es secundario. La insignia "Disponible…" y los rayos quedan en segundo plano. |
| Proyectos | La imagen de cada proyecto. El título de sección y la tarjeta quedan de apoyo. |
| Servicios | El título de sección + las dos tarjetas, con un "Ver servicio →" visible. |
| Sobre mí | La tarjeta 3D (aporta cercanía), siempre que el título y el texto se lean sin esfuerzo. |
| Contacto | El botón "Enviar mensaje". El texto legal va debajo del botón y más pequeño. El cuestionario es un enlace discreto. |
| Páginas web / Aplicaciones web | Titular + botón "Cuéntame tu proyecto". |
| Proyecto | Titular + maqueta, con un único botón principal. |
| Cuestionario | La pregunta actual + el botón "Siguiente". |

### Colores (nombrados por su papel)

```css
:root {
  /* Base (60 %) */
  --color-fondo: #F5F5F2;          /* blanco cálido (ya existe) */
  --color-superficie: #FBFBF9;     /* tarjetas, campos (sustituye al #fff puro) */
  --color-texto: #171717;          /* casi negro (ya existe) */
  --color-texto-suave: #5F5F5A;    /* texto de apoyo, ~5.9:1 sobre el fondo */
  --color-borde: #D8D8D2;          /* (ya existe) */
  --color-borde-campo: #8A8A84;    /* borde de los campos de formulario, 3,35:1 sobre la superficie (WCAG 1.4.11) */

  /* Marca (30 %) */
  --color-marca: #0F2457;          /* azul oscuro: enlaces, números, foco, bordes seleccionados (~13:1) */

  /* Acento (10 %): solo para el jefe */
  --color-accion: #F2A43A;         /* botón principal (ámbar). Probado sobre los rayos: se distingue. */
  --color-accion-hover: #E0902A;
  --color-sobre-accion: #0F2457;   /* texto del botón principal, ~7:1 */

  /* Avisos (siempre con texto o icono) */
  --color-exito: #1F7A3F;
  --color-error: #B42318;
  --color-atencion: #946200;
}
```

- Los contrastes de la lista son cálculos a mano: se comprueban con una herramienta al aplicar el color.
- El botón secundario conserva el efecto cristal actual.
- El anillo de foco usa `--color-marca` (el azul `#6aa9ff` actual no llega a 3:1).
- Si en pruebas el ámbar se confunde con los rayos, la alternativa es `#E8890C` (más intenso) o rebajar los rayos alrededor del botón.

### Letras

```css
:root {
  --letra-titulos: 'Inter', system-ui, sans-serif;
  --letra-texto: 'Inter', system-ui, sans-serif;
}
```

- Una sola familia (Inter), cargada en local en `woff2`, subconjunto latino y `font-display: swap`.
- Pesos: 400 en texto, 600 en etiquetas y botones, 700 en titulares.
- Alternativa a valorar en el paso de letras: Figtree o Plus Jakarta Sans, con algo más de calidez.

### Escalera de tamaños

| Nombre | Tamaño escritorio | Tamaño móvil | Se usa en |
|---|---|---|---|
| `--texto-titular` | 56px | 36px | h1 de la portada y de las páginas internas. Un solo tamaño: se quita la primera línea a `1.45em`. |
| `--texto-titulo` | 36px | 28px | h2 de cada sección y leyenda del cuestionario |
| `--texto-subtitulo` | 22px | 20px | h3, nombres de tarjeta |
| `--texto-normal` | 18px | 17px | Párrafos, incluida la frase bajo el titular |
| `--texto-pequeno` | 14px | 14px | Eyebrow, etiquetas, pie de página, texto legal |

- Interlineado: 1.6 en el texto y 1.15 en los títulos.

### Espaciado (tabla del 8)

```css
:root {
  --espacio-xs: 8px;       /* dentro de un grupo: icono-texto */
  --espacio-s: 16px;       /* título-párrafo */
  --espacio-m: 24px;       /* entre elementos de una tarjeta */
  --espacio-l: 32px;       /* entre tarjetas */
  --espacio-bloque: 48px;  /* título de sección → su contenido */
  --espacio-xl: 64px;      /* entre secciones (32px en móvil) */
  --espacio-xxl: 96px;     /* secciones muy destacadas */

  --ancho-texto: 65ch;     /* largo máximo de los párrafos */
  --ancho-titulo: 850px;   /* largo máximo de los títulos de sección */
  --radio: 16px;           /* tarjetas, imágenes y campos */
  --radio-pildora: 999px;  /* botones e insignia */
}
```

> El proyecto usa CSS normal con variables (no Tailwind), así que estos valores se definen en `:root` de `src/style.css`.

### Piezas reutilizables

| Pieza | Variantes | Notas |
|---|---|---|
| Botón | principal / secundario / enlace discreto | Principal: `--color-accion` sólido. Secundario: cristal. Enlace discreto: para el cuestionario. Mínimo 44 px de alto. |
| Tarjeta | proyecto / servicio / característica | Fondo `--color-superficie`, padding `--espacio-m`, radio `--radio`. Una sola pieza para las 5 versiones actuales. |
| Cabecera | única | Logo + menú. Sin botón (el principal está en la portada). |
| Sección | única | Eyebrow + título + contenido, separación `--espacio-xl`. |
| Párrafo de apoyo | única | `--texto-normal`, `--color-texto-suave`, `--ancho-texto`. Sustituye a las 7 versiones actuales. |
| CTA final | única | Una sola pieza para páginas de servicio y de proyecto. |
| Formulario | contacto / cuestionario | Mismo campo en los dos. Etiqueta pegada a su campo, errores con texto. |

> Cada pieza está definida una sola vez en la sección «5b. Piezas reutilizables» de `src/style.css`. Las clases de cada página solo añaden lo que las distingue (tamaño mínimo, rejilla…). Si hace falta una pieza nueva, se añade ahí y no en la hoja de la página.

---

## Parte 3 — El método para aplicarlo

1. **Guarda el estado en GitHub** antes de empezar (y trabaja en una rama: `git checkout -b mejora-diseno`).
2. **Rellena la Parte 2** (o pide a la IA que te la saque de la web actual, ver prompts).
3. **Aplica los cambios de uno en uno, en este orden:**
   1. Orden (que una cosa mande)
   2. Color
   3. Letras
   4. Aire
   5. Piezas y coherencia
4. **Después de cada paso, revisa:** ojos entornados, blanco y negro, móvil.
5. Si algo se rompe, **vuelve al último commit bueno**.
6. Al terminar, **guarda el antes y el después** (sirve para el portfolio y para enseñar a clientes).
7. Publica (Cloudflare Pages o Netlify) y prueba la versión publicada en el móvil.

---

## Parte 4 — Textos para pedirle cosas a la IA

**Sacar el sistema de una web existente**
> Revisa toda mi web y resume mis decisiones de diseño: colores, letras, tamaños y espacios. Ponle a cada una un nombre según su papel (por ejemplo `color-principal`, `hueco-mediano`), no según su aspecto. Señálame las incoherencias (colores casi iguales, botones distintos, tamaños parecidos) y propón una sola versión de cada cosa.

**Fijar las normas**
> Guarda este sistema de diseño como las normas del proyecto y respétalo siempre: [pega la Parte 2]. No inventes colores, letras ni espacios que no estén aquí. Si algo no encaja, avísame.

**Paso 1 — Orden**
> Aplica solo este cambio: en cada pantalla, que mande una sola cosa y baja el volumen de todo lo demás. Todavía no toques colores ni letras.

**Paso 2 — Color**
> Aplica solo los colores del sistema: mucho neutro, algo de color de marca y el color de acción reservado al botón principal. Comprueba que todo el texto cumple contraste AA.

**Paso 3 — Letras**
> Aplica solo las letras del sistema con la escalera de tamaños, párrafos de máximo 65 caracteres de ancho e interlineado cómodo.

**Paso 4 — Aire**
> Usa solo espacios de la tabla del 8: poco espacio dentro de cada grupo y mucho entre grupos. Alinea todo a la izquierda y no centres textos largos. En móvil, reduce los espacios grandes a la mitad.

**Paso 5 — Piezas**
> Unifica la web: todos los botones, tarjetas y secciones deben salir de las piezas definidas. No quiero dos versiones de la misma pieza.

**Revisión final**
> Mira la página como alguien que entra por primera vez y la ve dos segundos. Dime qué ve primero, qué tres cosas le roban atención al jefe y qué mejorarías.

**Probar alternativas**
> Hazme tres versiones de esta pantalla sin cambiar el contenido: en la primera manda el titular, en la segunda el botón y en la tercera la imagen.

---

## Parte 5 — Checklist antes de entregar

- [ ] Cada pantalla tiene un jefe claro (prueba de ojos entornados).
- [ ] Un solo botón principal por pantalla.
- [ ] Máximo 3–4 colores, repartidos 60-30-10.
- [ ] Sin negro ni blanco puros.
- [ ] Todo el texto cumple contraste AA; los avisos llevan texto o icono.
- [ ] Letra elegida a conciencia (no la de por defecto); 1 familia o 2 muy distintas.
- [ ] Solo los tamaños de la escalera.
- [ ] Párrafos de máximo ~65 caracteres e interlineado cómodo.
- [ ] Todos los espacios son de la tabla del 8; dentro menos que fuera.
- [ ] Todo alineado a la izquierda sobre la misma línea; nada largo centrado.
- [ ] Todas las piezas iguales entre sí (botones, tarjetas…).
- [ ] Ningún valor suelto en el código: todo usa los nombres del sistema.
- [ ] Probado en móvil, con buena luz y con la "prueba de la abuela".
- [ ] Animaciones sutiles y respetando `prefers-reduced-motion`.
- [ ] Velocidad comprobada (Lighthouse por encima de 90).

---

## Herramientas útiles

- **Colores:** [Coolors](https://coolors.co) (generar paletas) · [Realtime Colors](https://realtimecolors.com) (probarlas sobre una web de ejemplo)
- **Letras:** [Google Fonts](https://fonts.google.com) · [Fontjoy](https://fontjoy.com) (parejas de letras) · [WhatTheFont](https://www.myfonts.com/pages/whatthefont) (identificar una letra)
- **Logo:** [Recraft](https://www.recraft.ai) (logo de letras en SVG)
- **Inspiración:** Dribbble, Behance, Awwwards
- **Webs para estudiar:** stripe.com, linear.app, apple.com, notion.com, aesop.com, medium.com

## Lecturas recomendadas

*Refactoring UI* (Wathan y Schoger) · *No me hagas pensar* (Steve Krug) · *El libro de diseño para los que no son diseñadores* (Robin Williams) · *Laws of UX* (Jon Yablonski) · *Tipografía práctica* (Matthew Butterick) · *Atomic Design* (Brad Frost) · *Diseño para hackers* (David Kadavy)
