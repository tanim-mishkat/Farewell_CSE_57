// The intro's sword sound, made with Web Audio: no file to download.
// Browsers only allow sound after a tap or key press, so the context is made inside one.

let ctx: AudioContext | null = null

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext }

const close = (audio: AudioContext) => {
  if (ctx === audio) ctx = null
  audio.close().catch(() => {}) // already closed
}

/** Stops any sound and releases the context. */
export function closeAudio() {
  if (ctx) close(ctx)
}

/** Call inside a tap or key handler. Starts the audio context once. */
export function unlockAudio() {
  if (ctx) return
  const Ctx = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext
  if (!Ctx) return
  try {
    ctx = new Ctx()
    void ctx.resume()
    // iOS only opens the output once something starts inside the gesture.
    const silence = ctx.createBufferSource()
    silence.buffer = ctx.createBuffer(1, 1, 22050)
    silence.connect(ctx.destination)
    silence.start()
  } catch {
    ctx = null
  }
}

/** A sword swish: noise swept through a band-pass for the air, three bright partials for the blade. */
export function playSwish() {
  const audio = ctx
  if (!audio || audio.state === 'closed') return
  const t = audio.currentTime + 0.01

  const out = audio.createGain()
  out.gain.value = 0.6
  out.connect(audio.destination)

  const length = Math.round(audio.sampleRate * 0.5)
  const buffer = audio.createBuffer(1, length, audio.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) samples[i] = Math.random() * 2 - 1
  const noise = audio.createBufferSource()
  noise.buffer = buffer

  const band = audio.createBiquadFilter()
  band.type = 'bandpass'
  band.Q.value = 1.4
  band.frequency.setValueAtTime(500, t)
  band.frequency.exponentialRampToValueAtTime(5000, t + 0.16)
  band.frequency.exponentialRampToValueAtTime(1200, t + 0.42)

  const air = audio.createGain()
  air.gain.setValueAtTime(0.0001, t)
  air.gain.exponentialRampToValueAtTime(1, t + 0.1)
  air.gain.exponentialRampToValueAtTime(0.0001, t + 0.42)
  noise.connect(band).connect(air).connect(out)
  noise.start(t)
  noise.stop(t + 0.5)

  // The ring starts as the blade finishes the cut.
  const ringAt = t + 0.3
  for (const [frequency, level] of [
    [2400, 0.16],
    [3710, 0.09],
    [5290, 0.05],
  ]) {
    const osc = audio.createOscillator()
    osc.frequency.value = frequency
    const ring = audio.createGain()
    ring.gain.setValueAtTime(0.0001, ringAt)
    ring.gain.exponentialRampToValueAtTime(level, ringAt + 0.015)
    ring.gain.exponentialRampToValueAtTime(0.0001, ringAt + 0.6)
    osc.connect(ring).connect(out)
    osc.start(ringAt)
    osc.stop(ringAt + 0.65)
  }

  window.setTimeout(() => close(audio), 1500)
}
