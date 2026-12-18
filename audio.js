// Cloud Kick • "Updraft" — swung eighths, plucked chords and flute.
let ac, main, song, fx, air, timer, tick = 0, next = 0
let mode = 'home', chain = 0, levels = [.8, .55, .85], lastClick = -1
const active = new Set()
const hz = n => 440 * 2 ** ((n - 69) / 12)

export function mix(master, music, sfx) {
  levels = [master, music, sfx].map(n => Math.max(0, Math.min(1, Number(n) || 0)))
  if (!ac) return
  ;[main, song, fx].forEach((node, i) => {
    const muted = i === 1 && mode === 'pause'
    node.gain.setTargetAtTime(muted ? 0 : levels[i], ac.currentTime, .012)
  })
}

export function unlock() {
  if (!ac) {
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)()
    } catch { return }
    main = ac.createGain()
    const limiter = ac.createDynamicsCompressor()
    limiter.threshold.value = -10
    limiter.ratio.value = 6
    main.connect(limiter).connect(ac.destination)
    song = ac.createGain()
    fx = ac.createGain()
    song.connect(main)
    fx.connect(main)
    air = ac.createBuffer(1, ac.sampleRate / 2, ac.sampleRate)
    const samples = air.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    mix(...levels)
    document.addEventListener('visibilitychange', visibility)
    visibility()
  }
  if (ac.state !== 'running' && !document.hidden) ac.resume().catch(() => {})
}

function visibility() {
  clearInterval(timer)
  if (document.hidden) ac.suspend().catch(() => {})
  else {
    ac.resume().catch(() => {})
    timer = setInterval(schedule, 40)
  }
}

function voice(bus, t, type, from, to, vol, duration, attack = .006) {
  if (active.size >= (bus === song ? 18 : 32)) return
  const noise = type === 'air'
  const source = noise ? ac.createBufferSource() : ac.createOscillator()
  let pitch = source
  if (noise) {
    source.buffer = air
    pitch = ac.createBiquadFilter()
    pitch.type = 'bandpass'
    source.connect(pitch)
  } else source.type = type
  pitch.frequency.setValueAtTime(from, t)
  pitch.frequency.exponentialRampToValueAtTime(to, t + duration * .76)
  const env = ac.createGain()
  env.gain.setValueAtTime(0, t)
  env.gain.linearRampToValueAtTime(vol, t + attack)
  env.gain.exponentialRampToValueAtTime(.0001, t + duration)
  pitch.connect(env).connect(bus)
  active.add(source)
  source.onended = () => {
    active.delete(source)
    source.disconnect()
    pitch.disconnect()
    env.disconnect()
  }
  source.start(t)
  source.stop(t + duration + .005)
}

function bell(bus, t, n, vol, length) {
  const f = hz(n)
  voice(bus, t, 'sine', f * 1.005, f, vol, length)
  voice(bus, t, 'sine', f * 2.01, f * 2, vol * .28, length * .35)
}

export function sound(name) {
  if (!ac || !levels[0] || !levels[2] || document.hidden) return
  const t = ac.currentTime
  const slide = (type, f, end, vol, len, delay = 0) =>
    voice(fx, t + delay, type, f, end, vol, len)
  const cascade = (notes, spacing) =>
    notes.forEach((n, i) => bell(fx, t + i * spacing, n, .24, .45))
  switch (name) {
    case 'click':
      if (t - lastClick < .06) return
      lastClick = t
      slide('sine', 540, 940, .18, .088)
      break
    case 'launch':
      slide('air', 450, 4900, .35, .43)
      slide('sine', 210, 47, .55, .24)
      slide('triangle', 294, 1175, .21, .46, .04)
      break
    case 'good':
    case 'perfect': {
      const n = [74, 76, 78, 81, 83, 86, 88, 90][Math.min(7, chain)]
      slide('sine', 260, 56, .46, .19)
      slide('air', 2100, 460, .24, .12)
      cascade(name === 'perfect' ? [n - 7, n, n + 5] : [n], .048)
      break
    }
    case 'miss':
      slide('triangle', 260, 92, .23, .28)
      slide('air', 900, 300, .18, .22)
      break
    case 'record': cascade([74, 81, 86, 90, 93], .092); break
    case 'unlock': cascade([71, 74, 78, 81, 86, 90], .065); break
    case 'end': cascade([78, 76, 69, 62], .132); break
  }
}

export function track(state, combo = 0) {
  chain = Math.max(0, Math.floor(combo) || 0)
  if (state === mode) return
  if (mode !== 'pause' && state !== 'pause') tick = 0
  mode = state
  if (ac) {
    next = ac.currentTime + .025
    mix(...levels)
  }
}

const chords = [[38,54,57,64], [45,52,59,61], [47,54,57,62], [43,50,59,64],
                [38,54,57,64], [42,52,57,61], [43,54,59,62], [45,52,59,61]]
const tune = [
  78,0,81,83,0,81,76,0,  0,73,76,0,81,0,0,76,
  78,0,74,0,71,74,76,0,  79,0,0,78,76,0,0,0,
  0,74,78,0,83,81,0,86,  85,0,81,0,76,0,0,0,
  71,74,79,0,78,0,74,0,  76,0,73,76,81,0,0,0
]

function schedule() {
  if (mode === 'pause' || !levels[0] || !levels[1] || ac.state !== 'running') return
  const now = ac.currentTime
  if (next < now) next = now + .01
  const play = mode === 'play'
  while (next < now + .1) {
    const i = tick % 8
    if(mode==='dance'){
      const n=[76,81,76,81,78,0,74,0,76,81,76,81,83,0,81,0][tick%16]
      if(n)bell(song,next,n,.18,.21)
      if(i%2===0)voice(song,next,'sine',148,54,.22,.17)
      if(i===2||i===6)voice(song,next,'air',2400,920,.14,.12)
      tick=(tick+1)%16;next+=.25;continue
    }
    const [bass, ...chord] = chords[Math.floor(tick / 8)]
    const t = next
    if (i === 0 || i === 4) {
      const f = hz(bass + (i ? 7 : 0))
      voice(song, t, 'triangle', f * 1.02, f, .21, .55)
      if (play) voice(song, t, 'sine', 128, 48, .24, .18)
    }
    if (i === 2 || i === 6) {
      chord.forEach((n, j) => voice(song, t + j * .013, 'triangle', hz(n), hz(n), .07, play ? .24 : .54))
      if (play) voice(song, t, 'air', 2200, 900, .1, .14)
    }
    if (play && i % 2 && chain >= 2) {
      voice(song, t, 'air', 7400, 5100, .067, .082)
      if (chain >= 5) bell(song, t, chord[i % 3] + 12, .056, .21)
    }
    if (tune[tick] && mode !== 'end') {
      bell(song, t, tune[tick], .135, play ? .42 : .82)
    }
    next += (i % 2 ? .91 : 1.09) * 30 / (play ? 132 : 94)
    tick = (tick + 1) % tune.length
  }
}
