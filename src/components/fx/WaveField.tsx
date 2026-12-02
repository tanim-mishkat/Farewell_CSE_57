import { useEffect, useRef } from 'react'

// Flowing contour lines, after the wave-line pattern on the CSE 57 posters.
const VERTEX = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uA;
uniform vec3 uB;
uniform float uDensity;
uniform float uAlpha;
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
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 q = vec2(uv.x * uRes.x / uRes.y, uv.y);
  float t = uTime * 0.035;
  float d = distance(uv, uPointer);
  float field = q.y + 0.38 * fbm(q * 1.25 + vec2(t, -t * 0.7)) + 0.1 * exp(-d * d * 14.0);
  float v = field * uDensity;
  float w = fwidth(v);
  float a = 1.0 - smoothstep(w * 0.4, w * 1.4, abs(fract(v) - 0.5));
  vec3 c = mix(uA, uB, smoothstep(0.1, 0.9, uv.x * 0.7 + uv.y * 0.5));
  a *= uAlpha * smoothstep(0.0, 0.45, uv.y);
  color = vec4(c * a, a);
}`

interface Look {
  colorA: string
  colorB: string
  density: number
  alpha: number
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

/** Starts drawing. Returns a function that stops it. */
function start(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, program: WebGLProgram, look: Look) {
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const uRes = uniform('uRes')
  const uTime = uniform('uTime')
  const uPointer = uniform('uPointer')
  gl.uniform3fv(uniform('uA'), toRgb(look.colorA))
  gl.uniform3fv(uniform('uB'), toRgb(look.colorB))
  gl.uniform1f(uniform('uDensity'), look.density)
  gl.uniform1f(uniform('uAlpha'), look.alpha)

  // Software renderers (no GPU) and reduced motion get one still frame.
  const debug = gl.getExtension('WEBGL_debug_renderer_info')
  const renderer = String(gl.getParameter(debug ? debug.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /swiftshader|llvmpipe|software/i.test(renderer)
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const pointer = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 }
  const startedAt = performance.now()
  let frame = 0
  let visible = true

  const render = (now: number) => {
    pointer.x += (pointer.tx - pointer.x) * 0.04
    pointer.y += (pointer.ty - pointer.y) * 0.04
    gl.uniform1f(uTime, still ? 0 : (now - startedAt) / 1000)
    gl.uniform2f(uPointer, pointer.x, pointer.y)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const loop = (now: number) => {
    render(now)
    if (visible && !still) frame = requestAnimationFrame(loop)
  }
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.5)
    canvas.width = Math.round(canvas.clientWidth * dpr)
    canvas.height = Math.round(canvas.clientHeight * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uRes, canvas.width, canvas.height)
    render(performance.now())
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
    cancelAnimationFrame(frame)
    if (visible && !still) frame = requestAnimationFrame(loop)
  })
  visibility.observe(canvas)
  window.addEventListener('pointermove', onPointer, { passive: true })
  canvas.style.opacity = '1'

  return () => {
    cancelAnimationFrame(frame)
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
  className?: string
}

export function WaveField({ colorA, colorB, density = 20, alpha = 0.5, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let stop = () => {}
    let cancelled = false

    // Set up in an idle moment, and link the shader in the background where supported,
    // so the effect never competes with the first paint.
    const idle = (cb: () => void) => (window.requestIdleCallback ? window.requestIdleCallback(cb, { timeout: 2000 }) : window.setTimeout(cb, 200))
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout
    const handle = idle(() => {
      const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true })
      const program = gl && compile(gl)
      if (!gl || !program) return
      const parallel = gl.getExtension('KHR_parallel_shader_compile')
      const whenLinked = () => {
        if (cancelled) return
        if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
          requestAnimationFrame(whenLinked)
          return
        }
        if (gl.getProgramParameter(program, gl.LINK_STATUS)) stop = start(canvas, gl, program, { colorA, colorB, density, alpha })
      }
      whenLinked()
    })

    return () => {
      cancelled = true
      cancelIdle(handle)
      stop()
    }
  }, [colorA, colorB, density, alpha])

  return <canvas ref={ref} aria-hidden="true" className={className} style={{ opacity: 0, transition: 'opacity 1.2s' }} />
}
