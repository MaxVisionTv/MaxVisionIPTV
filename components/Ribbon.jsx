"use client";

import { useEffect, useRef } from "react";

// The wave from the Max Vision logo as real 3D metal ribbons, drawn with plain WebGL.
const VERT = `
attribute vec2 a;
uniform float uT, uAspect, uPhase, uShift, uWidth, uFrom, uTo;
uniform vec4 uPath; // left y, right y, swell, bend position
uniform vec2 uPointer;
varying vec3 vN;
varying vec2 vUv;
vec3 spine(float u) {
  float x = mix(uFrom, uTo, u);
  float s = smoothstep(uPath.w - 0.55, uPath.w + 0.55, u);
  float y = mix(uPath.x, uPath.y, s);
  // Motion sways around one good pose, so the ribbon never drifts edge-on.
  y += uPath.z * sin(u * 6.6 + uPhase + 2.0 + 0.45 * sin(uT * 0.42));
  y += 0.022 * sin(u * 11.0 - uT * 0.5 + uPhase * 2.0) + uShift * (0.45 + sin(u * 3.14));
  y += uPointer.y * 0.05 * sin(u * 3.14);
  float z = 0.35 * sin(u * 5.0 + 1.6 + 0.4 * sin(uT * 0.35) + uPhase);
  return vec3(x * uAspect, y, z);
}
void main() {
  float u = a.x, v = a.y;
  vec3 c = spine(u);
  vec3 t = normalize(spine(u + 0.004) - spine(u - 0.004));
  vec3 side = normalize(vec3(-t.y, t.x, 0.0));
  vec3 up = normalize(cross(t, side));
  float turn = 0.55 + 0.95 * sin(u * 4.2 + 1.8 + 0.4 * sin(uT * 0.5) + uPhase * 1.3) + uPointer.x * 0.18;
  float w = uWidth * pow(max(sin(3.14159 * u), 0.0), 0.75);
  vec3 across = cos(turn) * side + sin(turn) * up;
  vec3 face = normalize(cross(t, across));
  vec3 p = c + across * v * w + face * (1.0 - v * v) * w * 0.22;
  vN = normalize(face + across * v * 0.42);
  vUv = a;
  float k = 1.0 / (1.0 - p.z * 0.16);
  gl_Position = vec4(p.x * k / uAspect, p.y * k, -p.z * 0.4, 1.0);
}`;

const FRAG = `
precision highp float;
uniform vec3 uDark, uMid, uLit;
varying vec3 vN;
varying vec2 vUv;
void main() {
  vec3 n = normalize(vN);
  if (n.z < 0.0) n = -n;
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  float sky = smoothstep(-0.75, 0.9, r.y + r.x * 0.25);
  vec3 col = mix(uDark, uMid, sky);
  float softbox = smoothstep(0.16, 0.42, r.y) * (1.0 - smoothstep(0.62, 0.9, r.y));
  float strip = exp(-pow((r.x + 0.42) * 5.5, 2.0));
  col = mix(col, uLit, softbox * 0.72 + strip * 0.5);
  col *= 1.0 - 0.45 * exp(-pow((r.y + 0.18) * 5.0, 2.0));
  col += uLit * 0.35 * smoothstep(0.93, 1.0, abs(vUv.y));
  gl_FragColor = vec4(col, 1.0);
}`;

const GOLD = [[0.42, 0.21, 0.05], [0.86, 0.56, 0.2], [1.0, 0.9, 0.66]];
const SILVER = [[0.25, 0.26, 0.3], [0.66, 0.68, 0.72], [1.0, 1.0, 1.0]];
const BANDS = [
  { metal: SILVER, phase: 0.55, shift: -0.11, width: 0.15 },
  { metal: SILVER, phase: 0.95, shift: -0.23, width: 0.035 },
  { metal: GOLD, phase: 0, shift: 0.07, width: 0.13 },
  { metal: GOLD, phase: -0.3, shift: 0.2, width: 0.026 },
];
const SEG = 260;
const ROWS = 14;

function buildProgram(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

// path = [left y, right y, swell, bend]; y runs from -1 (bottom) to 1 (top).
export default function Ribbon({ path = [-0.2, 0.2, 0.14, 0.5], narrowPath, scale = 1, className = "" }) {
  const ref = useRef(null);
  const settings = useRef({ path, narrowPath, scale });

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" });
    if (!gl) return; // the page still works, just without the ribbon

    const points = [];
    for (let r = 0; r < ROWS; r++) {
      for (let i = 0; i <= SEG; i++) {
        points.push(i / SEG, (r / ROWS) * 2 - 1, i / SEG, ((r + 1) / ROWS) * 2 - 1);
      }
    }
    const vertices = new Float32Array(points);
    let loc = null;

    // Runs at the start, and again if the browser resets the graphics context.
    const setup = () => {
      const program = buildProgram(gl);
      if (!program) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
      const attr = gl.getAttribLocation(program, "a");
      gl.enableVertexAttribArray(attr);
      gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
      gl.enable(gl.DEPTH_TEST);
      loc = Object.fromEntries(
        ["uT", "uAspect", "uPhase", "uShift", "uWidth", "uFrom", "uTo", "uPath", "uPointer", "uDark", "uMid", "uLit"].map((n) => [n, gl.getUniformLocation(program, n)])
      );
    };
    const onLost = (e) => {
      e.preventDefault(); // tells the browser we want the context back
      loc = null;
    };
    const onRestored = () => {
      setup();
      draw(performance.now());
    };
    if (!gl.isContextLost()) setup();
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;
    let visible = false;

    const draw = (now) => {
      if (!loc) return;
      const { path: wide, narrowPath: narrow, scale: size } = settings.current;
      const aspect = canvas.width / canvas.height;
      const p = aspect < 1 && narrow ? narrow : wide;
      const fit = size * Math.min(1, 0.45 + aspect * 0.35);
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(loc.uT, still ? 4 : now / 1000 + 4);
      gl.uniform1f(loc.uAspect, aspect);
      gl.uniform1f(loc.uFrom, -1.12);
      gl.uniform1f(loc.uTo, 1.12);
      gl.uniform4fv(loc.uPath, p);
      gl.uniform2f(loc.uPointer, pointer.x, pointer.y);
      for (const b of BANDS) {
        gl.clear(gl.DEPTH_BUFFER_BIT); // later bands always pass cleanly in front
        gl.uniform1f(loc.uPhase, b.phase);
        gl.uniform1f(loc.uShift, b.shift * fit);
        gl.uniform1f(loc.uWidth, b.width * fit);
        gl.uniform3fv(loc.uDark, b.metal[0]);
        gl.uniform3fv(loc.uMid, b.metal[1]);
        gl.uniform3fv(loc.uLit, b.metal[2]);
        for (let r = 0; r < ROWS; r++) gl.drawArrays(gl.TRIANGLE_STRIP, r * (SEG + 1) * 2, (SEG + 1) * 2);
      }
    };
    const loop = (now) => {
      draw(now);
      frame = visible && !still ? requestAnimationFrame(loop) : 0;
    };
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      draw(performance.now());
    });
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    const move = (e) => {
      pointer.tx = (e.clientX / innerWidth) * 2 - 1;
      pointer.ty = 1 - (e.clientY / innerHeight) * 2;
    };
    resize.observe(canvas);
    watch.observe(canvas);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      removeEventListener("pointermove", move);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      // Browsers allow only a few live contexts, so free this one once the canvas has really left the page.
      setTimeout(() => {
        if (!canvas.isConnected) gl.getExtension("WEBGL_lose_context")?.loseContext();
      }, 0);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
