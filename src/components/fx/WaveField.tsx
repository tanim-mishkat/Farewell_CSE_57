import { useEffect, useRef, type RefObject } from 'react'
import { gsap } from '../../lib/gsap'

// Flowing contour lines, after the wave-line pattern on the CSE 57 posters.
const VERTEX = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`

// The intro cuts the field along a line through the centre (uNormal points into the top piece)
// and moves each piece by uTop or uBottom (canvas px, y up). With zero offsets nothing changes.
const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uA;
uniform vec3 uB;
uniform float uDensity;
uniform float uAlpha;
uniform float uFade;
uniform vec2 uNormal;
uniform vec2 uTop;
uniform vec2 uBottom;
out vec4 color;

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(dot(hash(i), f), dot(hash(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
             mix(dot(hash(i + vec2(0, 1)), f - vec2(0, 1)), dot(hash(i + vec2(1, 1)), f - vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
void main() {
  vec2 mid = 0.5 * uRes;
  vec2 st = gl_FragCoord.xy - uTop, sb = gl_FragCoord.xy - uBottom;
  bool inTop = dot(st - mid, uNormal) >= 0.0;
  float keep = (inTop || dot(sb - mid, uNormal) < 0.0) ? 1.0 : 0.0;
  // Once the pieces move, fwidth near a cut edge mixes both pieces; drop a 2 px band there.
  float edge = inTop ? dot(st - mid, uNormal) : -dot(sb - mid, uNormal);
  keep *= uTop == uBottom ? 1.0 : step(2.0, edge);
  vec2 uv = (inTop ? st : sb) / uRes;
  vec2 q = vec2(uv.x * uRes.x / uRes.y, uv.y);
  float t = uTime * 0.035;
  float d = distance(uv, uPointer);
  float field = q.y + 0.38 * fbm(q * 1.25 + vec2(t, -t * 0.7)) + 0.1 * exp(-d * d * 14.0);
  float v = field * uDensity;
  float w = fwidth(v);
  float a = 1.0 - smoothstep(w * 0.4, w * 1.4, abs(fract(v) - 0.5));
  vec3 c = mix(uA, uB, smoothstep(0.1, 0.9, uv.x * 0.7 + uv.y * 0.5));
  a *= uAlpha * keep * (uFade > 0.5 ? smoothstep(0.0, 0.45, uv.y) : 1.0);
  color = vec4(c * a, a);
}`

/** How far each piece of the intro's cut has moved, in CSS px (y down). */
export interface Split {
  tx: number
  ty: number
  bx: number
  by: number
}

interface Look {
  colorA: string
  colorB: string
  density: number
  alpha: number
  fade: boolean
  tilt: number
}

const toRgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

/** Compiles and links without waiting; check LINK_STATUS later. */
function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return program
}

/** Starts drawing on the GSAP ticker, after GSAP has moved things this frame. Returns a function that stops it. */
function start(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, program: WebGLProgram, look: Look, split?: RefObject<Split>) {
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const [uRes, uTime, uPointer, uTop, uBottom] = ['uRes', 'uTime', 'uPointer', 'uTop', 'uBottom'].map(uniform)
  gl.uniform3fv(uniform('uA'), toRgb(look.colorA))
  gl.uniform3fv(uniform('uB'), toRgb(look.colorB))
  gl.uniform1f(uniform('uDensity'), look.density)
  gl.uniform1f(uniform('uAlpha'), look.alpha)
  gl.uniform1f(uniform('uFade'), look.fade ? 1 : 0)
  gl.uniform2f(uniform('uNormal'), Math.sin(look.tilt), Math.cos(look.tilt))

  // Software renderers (no GPU) and reduced motion get still frames.
  const debug = gl.getExtension('WEBGL_debug_renderer_info')
  const renderer = String(gl.getParameter(debug ? debug.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /swiftshader|llvmpipe|software/i.test(renderer)
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const pointer = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 }
  const startedAt = performance.now()
  const drawn = { tx: NaN, ty: NaN, bx: NaN, by: NaN }
  let visible = true

  const render = () => {
    pointer.x += (pointer.tx - pointer.x) * 0.04
    pointer.y += (pointer.ty - pointer.y) * 0.04
    gl.uniform1f(uTime, still ? 0 : (performance.now() - startedAt) / 1000)
    gl.uniform2f(uPointer, pointer.x, pointer.y)
    const s = split?.current
    if (s) {
      // Canvas px per CSS px; not devicePixelRatio, which is capped below.
      const sx = canvas.width / (canvas.clientWidth || 1)
      const sy = canvas.height / (canvas.clientHeight || 1)
      gl.uniform2f(uTop, s.tx * sx, -s.ty * sy)
      gl.uniform2f(uBottom, s.bx * sx, -s.by * sy)
      Object.assign(drawn, s)
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  // Still pictures redraw only when the cut moves.
  const tick = () => {
    const s = split?.current
    if (still && (!s || (s.tx === drawn.tx && s.ty === drawn.ty && s.bx === drawn.bx && s.by === drawn.by))) return
    render()
  }
  const sync = () => {
    gsap.ticker.remove(tick)
    if (visible && (!still || split)) gsap.ticker.add(tick)
  }
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.5)
    canvas.width = Math.round(canvas.clientWidth * dpr)
    canvas.height = Math.round(canvas.clientHeight * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uRes, canvas.width, canvas.height)
    render()
  }
  const onPointer = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect()
    pointer.tx = (e.clientX - r.left) / r.width
    pointer.ty = 1 - (e.clientY - r.top) / r.height
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  visibility.observe(canvas)
  window.addEventListener('pointermove', onPointer, { passive: true })
  canvas.style.opacity = '1'

  return () => {
    gsap.ticker.remove(tick)
    resizeObserver.disconnect()
    visibility.disconnect()
    window.removeEventListener('pointermove', onPointer)
  }
}

interface Props {
  colorA: string
  colorB: string
  density?: number
  alpha?: number
  /** Fade the lines out towards the bottom. */
  fade?: boolean
  /** Start on the next frame instead of in an idle moment. */
  eager?: boolean
  /** Set up only once this is true. */
  active?: boolean
  /** Angle of the cut line in radians, falling to the right. */
  tilt?: number
  /** The intro's cut, read every frame. */
  split?: RefObject<Split>
  className?: string
}

export function WaveField({ colorA, colorB, density = 20, alpha = 0.5, fade = true, eager = false, active = true, tilt = 0, split, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host || !active) return
    // A fresh canvas each time: a canvas whose context was released cannot draw again.
    const canvas = document.createElement('canvas')
    canvas.style.cssText = `display:block;width:100%;height:100%;opacity:0;transition:opacity ${eager ? 0.4 : 1.2}s`
    host.append(canvas)
    let gl: WebGL2RenderingContext | null = null
    let stop = () => {}
    let cancelled = false

    // Link the shader in the background where supported, so it never blocks a frame.
    const setup = () => {
      gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true })
      const program = gl && compile(gl)
      if (!gl || !program) return
      const context = gl
      const parallel = context.getExtension('KHR_parallel_shader_compile')
      const whenLinked = () => {
        if (cancelled) return
        if (parallel && !context.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
          requestAnimationFrame(whenLinked)
          return
        }
        if (context.getProgramParameter(program, context.LINK_STATUS)) stop = start(canvas, context, program, { colorA, colorB, density, alpha, fade, tilt }, split)
      }
      // Without the extension the status query blocks until the link is done, so give the GPU time to finish it first.
      if (parallel) whenLinked()
      else window.setTimeout(whenLinked, 300)
    }

    // By default wait for an idle moment, so the effect never competes with the first paint.
    let cancelSetup: () => void
    if (eager) {
      const id = requestAnimationFrame(setup)
      cancelSetup = () => cancelAnimationFrame(id)
    } else if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(setup, { timeout: 2000 })
      cancelSetup = () => window.cancelIdleCallback(id)
    } else {
      const id = window.setTimeout(setup, 200)
      cancelSetup = () => window.clearTimeout(id)
    }

    return () => {
      cancelled = true
      cancelSetup()
      stop()
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
    }
  }, [colorA, colorB, density, alpha, fade, eager, active, tilt, split])

  return <div ref={ref} aria-hidden="true" className={className} />
}
