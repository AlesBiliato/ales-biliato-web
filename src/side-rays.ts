// Rayos de luz laterales con WebGL2 (sin dependencias).
// Uso: const rayos = createSideRays(contenedor, { opciones });
//      rayos.setPaused(true) detiene el render; rayos.dispose() lo libera.

type Origin =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "right"
  | "left";

export interface SideRaysOptions {
  rayColor1?: string;
  rayColor2?: string;
  blend?: number;
  origin?: Origin;
  speed?: number;
  intensity?: number;
  spread?: number;
  density?: number;
  sharpness?: number;
  tilt?: number;
  falloff?: number;
  glow?: number;
  saturation?: number;
  dust?: number;
  followMouse?: boolean;
  mouseInfluence?: number;
  intro?: boolean;
  lightMode?: boolean;
  opacity?: number;
  maxDevicePixelRatio?: number;
  /** Límite de fotogramas por segundo (0 = sin límite). */
  maxFps?: number;
}

type Frame = { flipX: number; flipY: number; side: number };

const PIXEL_BUDGET = 2.4e6;
const TAU = Math.PI * 2;

const ORIGINS: Record<Origin, Frame> = {
  "top-right": { flipX: 0, flipY: 0, side: 0 },
  "top-left": { flipX: 1, flipY: 0, side: 0 },
  "bottom-right": { flipX: 0, flipY: 1, side: 0 },
  "bottom-left": { flipX: 1, flipY: 1, side: 0 },
  right: { flipX: 0, flipY: 0, side: 1 },
  left: { flipX: 1, flipY: 0, side: 1 },
};

const VERTEX = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uBlend;
uniform float uIntensity;
uniform float uSpread;
uniform float uDensity;
uniform float uSharpness;
uniform float uFalloff;
uniform float uGlow;
uniform float uSaturation;
uniform float uDust;
uniform float uOpacity;
uniform float uReveal;
uniform float uLight;
uniform vec3 uFrame;
uniform float uAim;
uniform vec3 uFocus;
uniform float uSway;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

float shafts(float u, float t, float seed, float aa) {
  float sway = (0.4 * sin(t * 0.31 + seed) + 0.24 * sin(t * 0.17 + seed * 2.3)) * uSway;
  float n = 0.7 * noise(vec2(u + sway + seed, t * 0.3)) + 0.3 * noise(vec2(u * 2.4 + sway * 1.5 + seed * 1.7, t * 0.45 + 3.0));
  float width = mix(0.5, 0.1, uSharpness);
  float s = mix(smoothstep(0.5 - width, 0.5 + width, n), 0.5, aa);
  return mix(0.05, 1.0, s);
}

float motes(vec2 p, float cell, float t, float seed) {
  p += vec2(t * 0.021, -t * 0.013) + seed * 7.31;
  vec2 grid = p / cell;
  vec2 id = floor(grid);
  vec2 f = grid - id;
  float h = hash(id + seed);
  if (h > 0.5) return 0.0;
  vec2 center = 0.25 + 0.5 * vec2(hash(id + 1.7 + seed), hash(id + 3.1 + seed));
  center += 0.1 * vec2(sin(t * 0.7 + h * 31.0), cos(t * 0.6 + h * 23.0));
  float size = mix(0.035, 0.09, hash(id + 5.3 + seed));
  float edge = length(fwidth(grid)) * 0.7;
  float twinkle = 0.55 + 0.45 * sin(t * 1.9 + h * 41.0);
  return (1.0 - smoothstep(size - edge, size + edge, length(f - center))) * twinkle;
}

void main() {
  float aspect = uResolution.x / uResolution.y;
  vec2 q = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  if (uFrame.x > 0.5) q.x = -q.x;
  if (uFrame.y > 0.5) q.y = -q.y;
  vec2 source = uFrame.z > 0.5 ? vec2(aspect * 0.5 + 0.42, 0.3) : vec2(aspect * 0.5 + 0.1, 0.62);
  float heading = (uFrame.z > 0.5 ? 3.42 : -2.48) + uAim + 0.035 * sin(uTime * 0.21) * uSway;
  vec2 v = q - source;
  float r = length(v);
  float angle = mod(atan(v.y, v.x) - heading + 3.14159265, 6.28318531) - 3.14159265;
  float t = uTime;
  float u = angle * uDensity;
  float aa = smoothstep(0.12, 0.45, fwidth(u));
  float offset = uSpread * 0.22;
  float fanA = exp(-pow((angle + offset) / uSpread, 2.0) * 1.4);
  float fanB = exp(-pow((angle - offset) / (uSpread * 1.15), 2.0) * 1.4);
  float focus = 1.0 + uFocus.z * exp(-pow((angle - uFocus.x) / uFocus.y, 2.0));
  float lightA = fanA * shafts(u, t, 0.0, aa) * focus;
  float lightB = fanB * shafts(u * 0.83, t * 0.6, 17.0, aa) * focus;
  float reach = 1.0 / (1.0 + pow(r / 0.4, uFalloff));
  vec3 glowColor = mix(uColorA, uColorB, uBlend);
  vec3 light = (uColorA * lightA * (1.0 - uBlend) + uColorB * lightB * uBlend) * 2.0 * reach;
  light += glowColor * uGlow * exp(-pow(r / 0.4, 2.0));
  if (uDust > 0.0) {
    float sparkle = motes(q, 0.06, t, 0.0) + 0.7 * motes(q, 0.038, t * 0.8, 9.0);
    light += mix(glowColor, vec3(1.0), 0.6) * sparkle * (lightA + lightB) * reach * uDust * 2.5;
  }
  light *= uIntensity * (1.0 - smoothstep(uReveal * 2.6 - 0.45, uReveal * 2.6, r)) * smoothstep(0.0, 0.35, uReveal);
  float gray = dot(light, vec3(0.2126, 0.7152, 0.0722));
  light = max(mix(vec3(gray), light, uSaturation), 0.0);
  float peak = max(light.r, max(light.g, light.b));
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  if (uLight > 0.5) {
    vec3 ink = pow(light / max(peak, 1e-4), vec3(2.0)) * 0.75;
    float alpha = clamp(pow(1.0 - exp(-peak * 2.6), 2.5) * 0.9 * uOpacity + grain, 0.0, 1.0);
    fragColor = vec4(pow(ink, vec3(1.0 / 2.2)) * alpha, alpha);
    return;
  }
  float mapped = 1.0 - exp(-peak);
  vec3 tone = light * (mapped / max(peak, 1e-4));
  tone = mix(tone, vec3(mapped), smoothstep(0.7, 1.0, mapped) * 0.55);
  vec3 shown = clamp(tone * uOpacity, 0.0, 1.0);
  float alpha = max(shown.r, max(shown.g, shown.b));
  vec3 color = clamp(shown * alpha + grain, 0.0, 1.0);
  fragColor = vec4(min(color, vec3(alpha)), alpha);
}`;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const wrapAngle = (angle: number) =>
  ((((angle + Math.PI) % TAU) + TAU) % TAU) - Math.PI;

const parseColor = (value: string): number[] => {
  const text = String(value || "").trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const full =
      hex[1].length === 3 ? hex[1].replace(/./g, (d) => d + d) : hex[1];
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
  }
  return [1, 1, 1];
};

const geometryFor = (frame: Frame, aspect: number) => ({
  source: frame.side ? [aspect * 0.5 + 0.42, 0.3] : [aspect * 0.5 + 0.1, 0.62],
  heading: frame.side ? 3.42 : -2.48,
});

export function createSideRays(
  container: HTMLElement,
  options: SideRaysOptions = {},
): { setPaused: (paused: boolean) => void; dispose: () => void } | null {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;display:block";
  container.appendChild(canvas);

  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  if (!gl) {
    canvas.remove();
    return null;
  }

  const vertex = gl.createShader(gl.VERTEX_SHADER)!;
  gl.shaderSource(vertex, VERTEX);
  gl.compileShader(vertex);
  const fragment = gl.createShader(gl.FRAGMENT_SHADER)!;
  gl.shaderSource(fragment, FRAGMENT);
  gl.compileShader(fragment);
  const program = gl.createProgram()!;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    canvas.remove();
    return null;
  }
  const u: Record<string, WebGLUniformLocation | null> = {};
  const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < uniformCount; i++) {
    const info = gl.getActiveUniform(program, i);
    if (info) u[info.name] = gl.getUniformLocation(program, info.name);
  }

  const s = {
    colorA: parseColor(options.rayColor1 ?? "#FFC46B"),
    colorB: parseColor(options.rayColor2 ?? "#96c8ff"),
    blend: clamp(options.blend ?? 0.6, 0, 1),
    frame: ORIGINS[options.origin ?? "top-right"],
    speed: Math.max(0, options.speed ?? 2.5) * 0.4,
    intensity: Math.max(0, options.intensity ?? 2) * 0.75,
    spread: clamp(options.spread ?? 2, 0.1, 8) * 0.225,
    density: clamp(options.density ?? 5, 1, 40),
    sharpness: clamp(options.sharpness ?? 0.5, 0, 1),
    tilt: (clamp(options.tilt ?? 0, -180, 180) * Math.PI) / 180,
    falloff: clamp(options.falloff ?? 1.6, 0.2, 6),
    glow: Math.max(0, options.glow ?? 1) * 1.2,
    saturation: Math.max(0, options.saturation ?? 1),
    dust: clamp(options.dust ?? 0, 0, 1),
    followMouse: options.followMouse ?? true,
    mouseInfluence: clamp(options.mouseInfluence ?? 0.5, 0, 1),
    light: options.lightMode ?? false,
    opacity: clamp(options.opacity ?? 1, 0, 1),
    maxRatio: clamp(options.maxDevicePixelRatio ?? 2, 0.5, 3),
    frameGap: options.maxFps && options.maxFps > 0 ? 1000 / options.maxFps : 0,
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vao = gl.createVertexArray();
  const size = { width: 1, height: 1 };
  const pointer = { x: 0, y: 0, inside: false };
  const aim = { value: 0, velocity: 0 };
  const focus = { angle: 0, strength: 0 };
  let time = Math.random() * 100;
  let reveal = (options.intro ?? true) && !reduced ? 0 : 1;
  let raf = 0;
  let last = 0;
  let lastDraw = 0;
  let pageVisible = document.visibilityState !== "hidden";
  let paused = false;
  let resizePending = true;
  let disposed = false;

  const applyResize = () => {
    const cssWidth = Math.max(1, container.clientWidth);
    const cssHeight = Math.max(1, container.clientHeight);
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      s.maxRatio,
      Math.sqrt(PIXEL_BUDGET / (cssWidth * cssHeight)),
    );
    const width = Math.max(1, Math.round(cssWidth * ratio));
    const height = Math.max(1, Math.round(cssHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    size.width = cssWidth;
    size.height = cssHeight;
  };

  const pointerAngle = () => {
    let x = (pointer.x - size.width / 2) / size.height;
    let y = (size.height / 2 - pointer.y) / size.height;
    if (s.frame.flipX) x = -x;
    if (s.frame.flipY) y = -y;
    const { source, heading } = geometryFor(s.frame, size.width / size.height);
    return wrapAngle(Math.atan2(y - source[1], x - source[0]) - heading - s.tilt);
  };

  const frame = (now: number) => {
    raf = 0;
    if (disposed || paused || !pageVisible) return;
    // Con límite de fps se salta el dibujo (el tiempo sigue contando) y se
    // espera al siguiente fotograma del navegador.
    if (s.frameGap && now - lastDraw < s.frameGap - 2) {
      raf = requestAnimationFrame(frame);
      return;
    }
    lastDraw = now;
    if (resizePending) {
      resizePending = false;
      applyResize();
    }
    const dt = clamp((now - last) / 1000 || 0, 0, 0.05);
    last = Math.max(last, now);
    time += dt * s.speed * (reduced ? 0.3 : 1);
    if (reveal < 1) reveal = Math.min(1, reveal + dt / 1.6);

    const tracking = s.followMouse && pointer.inside && !reduced;
    const pointed = tracking ? pointerAngle() : 0;
    const target = tracking
      ? clamp(pointed, -s.spread, s.spread) * s.mouseInfluence
      : 0;
    const focusTarget = tracking ? s.mouseInfluence : 0;
    const ease = 1 - Math.exp(-dt * 6);
    if (tracking) {
      focus.angle +=
        (clamp(pointed - aim.value, -s.spread * 1.5, s.spread * 1.5) -
          focus.angle) *
        ease;
    }
    focus.strength += (focusTarget - focus.strength) * ease;
    const stiffness = 18;
    const damping = 2 * Math.sqrt(stiffness);
    aim.velocity += ((target - aim.value) * stiffness - aim.velocity * damping) * dt;
    aim.value += aim.velocity * dt;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(program);
    gl.bindVertexArray(vao);
    gl.uniform2f(u.uResolution, canvas.width, canvas.height);
    gl.uniform1f(u.uTime, time);
    gl.uniform3f(u.uColorA, s.colorA[0], s.colorA[1], s.colorA[2]);
    gl.uniform3f(u.uColorB, s.colorB[0], s.colorB[1], s.colorB[2]);
    gl.uniform1f(u.uBlend, s.blend);
    gl.uniform1f(u.uIntensity, s.intensity);
    gl.uniform1f(u.uSpread, s.spread);
    gl.uniform1f(u.uDensity, s.density);
    gl.uniform1f(u.uSharpness, s.sharpness);
    gl.uniform1f(u.uFalloff, s.falloff);
    gl.uniform1f(u.uGlow, s.glow);
    gl.uniform1f(u.uSaturation, s.saturation);
    gl.uniform1f(u.uDust, s.dust);
    gl.uniform1f(u.uOpacity, s.opacity);
    gl.uniform1f(u.uReveal, 1 - Math.pow(1 - reveal, 3));
    gl.uniform1f(u.uLight, s.light ? 1 : 0);
    gl.uniform3f(u.uFrame, s.frame.flipX, s.frame.flipY, s.frame.side);
    gl.uniform1f(u.uAim, s.tilt + aim.value);
    gl.uniform3f(
      u.uFocus,
      focus.angle,
      Math.max(0.06, s.spread * 0.25),
      focus.strength * 1.4,
    );
    gl.uniform1f(u.uSway, reduced ? 0 : 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const settling =
      Math.abs(target - aim.value) > 1e-4 ||
      Math.abs(aim.velocity) > 1e-4 ||
      Math.abs(focusTarget - focus.strength) > 1e-3;
    const busy = (s.speed > 0 && !reduced) || reveal < 1 || settling;
    if (busy) raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (raf || disposed || paused || !pageVisible) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const onPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    wake();
  };
  const onLeave = () => {
    pointer.inside = false;
    wake();
  };
  const onVisibility = () => {
    pageVisible = document.visibilityState !== "hidden";
    wake();
  };
  const resizeObserver = new ResizeObserver(() => {
    resizePending = true;
    wake();
  });
  resizeObserver.observe(container);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", onVisibility);
  wake();

  return {
    setPaused(value: boolean) {
      if (paused === value) return;
      paused = value;
      if (!paused) wake();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    },
  };
}
