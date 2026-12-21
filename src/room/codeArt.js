/* Code art: a picture redrawn as text.
   1. Draw the picture tiny: one pixel per character cell.
   2. Read each pixel's brightness and pick a character: dark = sparse, bright = dense.
   3. Print that character in the pixel's own color.
   4. Do it again next frame. */
const RAMP = ' .,:;-~=+*xX#%@'

// Returns a draw function. `paint(ctx, cols, rows, ...args)` draws the tiny source picture.
function ascii(target, cols, rows, paint) {
  const src = document.createElement('canvas'); src.width = cols; src.height = rows
  const sx = src.getContext('2d', { willReadFrequently: true })
  const cx = target.getContext('2d')
  const cw = target.width / cols, ch = target.height / rows
  return (...args) => {
    sx.setTransform(1, 0, 0, 1, 0, 0); sx.filter = 'none'
    paint(sx, cols, rows, ...args)
    const px = sx.getImageData(0, 0, cols, rows).data
    cx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--ascii-bg') || '#04070c'
    cx.fillRect(0, 0, target.width, target.height)
    cx.font = `600 ${ch * .92}px "JetBrains Mono", monospace`; cx.textBaseline = 'top'
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4, r = px[i], g = px[i + 1], b = px[i + 2]
      const l = (.299 * r + .587 * g + .114 * b) / 255
      if (l < .045) continue
      const k = (105 + 150 * l) / Math.max(r, g, b, 1) // lift the color so the letters glow
      cx.fillStyle = `rgb(${r * k | 0},${g * k | 0},${b * k | 0})`
      cx.fillText(RAMP[Math.min(RAMP.length - 1, l * RAMP.length * 1.15 | 0)], x * cw, y * ch)
    }
    return { cx, cw, ch }
  }
}

// Things outside the window. A fixed seed keeps the skyline the same on every visit.
let seed = 7
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const towers = Array.from({ length: 22 }, (_, i) => ({ x: i * 4.6 + rnd() * 2 - 1, w: 3 + rnd() * 4 | 0, h: 9 + rnd() * 24 | 0, lit: Array.from({ length: 40 }, () => rnd()) }))
const drops = Array.from({ length: 110 }, () => ({ x: rnd() * 110, y: rnd() * 56, v: .7 + rnd() * 1.1, n: 2 + rnd() * 3 | 0 }))
const flakes = Array.from({ length: 90 }, () => ({ x: rnd() * 100, y: rnd() * 56, v: .12 + rnd() * .25, p: rnd() * 6 }))
const clouds = Array.from({ length: 5 }, () => ({ x: rnd() * 100, y: 6 + rnd() * 16, r: 6 + rnd() * 7, v: .5 + rnd() }))
const streams = Array.from({ length: 46 }, (_, i) => ({ x: i * 2.2 + rnd(), y: rnd() * 80 - 30, v: .4 + rnd() * .9, n: 6 + rnd() * 12 | 0 }))
const blooms = Array.from({ length: 15 }, (_, i) => ({ x: 6 + i * 6.3 + rnd() * 3, h: 14 + rnd() * 26, r: 2.2 + rnd() * 2, c: ['#ff5d8f', '#ffd23f', '#ff7b54', '#c77dff', '#fff1b8', '#ff4d6d', '#7bdff2'][i % 7], p: rnd() * 6 }))
const flies = Array.from({ length: 16 }, () => ({ x: rnd() * 100, y: 8 + rnd() * 36, p: rnd() * 6 }))
const GLYPHS = '01{}[]<>/=;:+*#$&'
const weather = { flash: 0, nextFlash: 6 }

function sillPlant(sx, H, t) {
  const sway = (h) => Math.sin(t * .9 + h) * h * .07
  sx.fillStyle = '#b5623c'; sx.fillRect(11, H - 8, 11, 8); sx.fillStyle = '#d07a4c'; sx.fillRect(10, H - 9, 13, 2)
  const stems = [[16, 22, '#ff5d8f'], [12, 17, '#ffd23f'], [20, 18, '#ff7b54'], [9, 12, '#c77dff'], [23, 11, '#ff5d8f'], [16, 12, '#fff1b8']]
  stems.forEach(([x, h, c], i) => {
    sx.strokeStyle = '#3fae5a'; sx.lineWidth = 1; sx.beginPath(); sx.moveTo(16.5, H - 9)
    sx.quadraticCurveTo(x, H - 9 - h * .5, x + sway(h), H - 9 - h); sx.stroke()
    sx.fillStyle = c; sx.beginPath(); sx.arc(x + sway(h), H - 9 - h, 2.3 + (i % 2) * .7, 0, 7); sx.fill()
  })
}
function paintCity(sx, W, H, t, mode) {
  const sky = { rain: ['#02040a', '#0b1a33', '#1b3355'], sunset: ['#2d2160', '#d0566a', '#ffd98a'], snow: ['#0a0f20', '#252f52', '#59648f'] }[mode]
  const g = sx.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, sky[0]); g.addColorStop(.62, sky[1]); g.addColorStop(1, sky[2])
  sx.fillStyle = g; sx.fillRect(0, 0, W, H)
  if (mode === 'sunset') {
    sx.fillStyle = '#fff1b8'; sx.beginPath(); sx.arc(70, 36, 7, 0, 7); sx.fill()
    sx.fillStyle = 'rgba(255, 214, 190, .55)'
    clouds.forEach((c) => { const x = (c.x + t * c.v) % 130 - 15; sx.beginPath(); sx.ellipse(x, c.y, c.r, c.r * .32, 0, 0, 7); sx.fill() })
  } else {
    sx.fillStyle = '#cfd9ee'; sx.beginPath(); sx.arc(78, 10, 4.5, 0, 7); sx.fill()
    sx.fillStyle = sky[0]; sx.beginPath(); sx.arc(76.3, 9, 4, 0, 7); sx.fill()
    if (mode === 'rain') {
      if (t > weather.nextFlash) { weather.flash = 1; weather.nextFlash = t + 7 + Math.random() * 9 }
      if (weather.flash > .02) { sx.fillStyle = `rgba(170, 195, 255, ${weather.flash * .45})`; sx.fillRect(0, 0, W, H); weather.flash *= .8 } else weather.flash = 0
    }
  }
  const wall = { rain: '#18233b', sunset: '#3a1d3c', snow: '#1d2740' }[mode]
  towers.forEach((b, bi) => {
    sx.fillStyle = wall; sx.fillRect(b.x, H - 7 - b.h, b.w, b.h)
    if (mode === 'snow') { sx.fillStyle = '#e8f0ff'; sx.fillRect(b.x, H - 8 - b.h, b.w, 1.4) }
    let n = 0
    for (let y = H - 5 - b.h; y < H - 9; y += 2) for (let x = b.x + .5; x < b.x + b.w - 1; x += 2) {
      const on = (b.lit[n++ % 40] + Math.floor(t / 5 + bi) * .37) % 1 > (mode === 'sunset' ? .78 : .55)
      if (on) { sx.fillStyle = mode === 'sunset' ? '#ffe9a8' : '#ffc874'; sx.fillRect(x, y, 1, 1) }
    }
  })
  sx.fillStyle = { rain: '#0a1120', sunset: '#28142b', snow: '#c9d4ee' }[mode]; sx.fillRect(0, H - 7, W, 7)
  sillPlant(sx, H, t)
}
function paintGarden(sx, W, H, t) {
  sx.fillStyle = '#020503'; sx.fillRect(0, 0, W, H)
  sx.fillStyle = '#123a1c'; sx.fillRect(0, H - 4, W, 4)
  blooms.forEach((f) => {
    const sway = Math.sin(t * .8 + f.p) * f.h * .08, tx = f.x + sway, ty = H - 4 - f.h
    sx.strokeStyle = '#2f9e4f'; sx.lineWidth = 1.2; sx.beginPath(); sx.moveTo(f.x, H - 4); sx.quadraticCurveTo(f.x, H - 4 - f.h * .5, tx, ty); sx.stroke()
    sx.fillStyle = '#2f9e4f'; sx.beginPath(); sx.ellipse(f.x + 2 + sway * .4, H - 4 - f.h * .45, 2.6, 1, -.6, 0, 7); sx.fill()
    sx.fillStyle = f.c
    for (let i = 0; i < 6; i++) { const a = i * 1.047 + t * .15 + f.p; sx.beginPath(); sx.arc(tx + Math.cos(a) * f.r, ty + Math.sin(a) * f.r, f.r * .72, 0, 7); sx.fill() }
    sx.fillStyle = '#fff6c9'; sx.beginPath(); sx.arc(tx, ty, f.r * .55, 0, 7); sx.fill()
  })
}
function paintCode(sx, W, H) {
  sx.fillStyle = '#010503'; sx.fillRect(0, 0, W, H)
  sx.fillStyle = '#21b673'; sx.textAlign = 'center'; sx.textBaseline = 'middle'
  sx.font = 'bold 19px Arial, sans-serif'; sx.fillText('ANTONIO', W / 2, H * .36)
  sx.font = 'bold 17px Arial, sans-serif'; sx.fillText('FABRIZIO', W / 2, H * .66)
  sx.textAlign = 'start'
}

// The window. Returns draw(seconds, scene), which also reports how bright the lightning is (0 to 1).
export function windowPainter(canvas) {
  const render = ascii(canvas, 100, 56, (sx, W, H, t, mode) => (mode === 'garden' ? paintGarden : mode === 'code' ? paintCode : paintCity)(sx, W, H, t, mode))
  return (t, mode) => {
    const { cx, cw, ch } = render(t, mode)
    const put = (c, x, y, color) => { cx.fillStyle = color; cx.fillText(c, (x | 0) * cw, (y | 0) * ch) }
    if (mode === 'rain') drops.forEach((d) => {
      d.y += d.v; d.x -= d.v * .22
      if (d.y > 58) { d.y = -4; d.x = Math.random() * 112 }
      for (let i = 0; i < d.n; i++) put('/', d.x + i * .22, d.y - i, `rgba(150, 195, 255, ${.85 - i * .22})`)
    })
    if (mode === 'snow') flakes.forEach((f) => {
      f.y += f.v; if (f.y > 50) { f.y = -1; f.x = Math.random() * 100 }
      put(f.v > .25 ? '*' : '.', f.x + Math.sin(t + f.p) * 1.5, f.y, `rgba(240, 246, 255, ${.5 + f.v * 1.6})`)
    })
    if (mode === 'sunset') for (let i = 0; i < 4; i++) put(Math.sin(t * 4 + i) > 0 ? 'v' : '~', (t * (3 + i) + i * 27) % 110 - 5, 8 + i * 4 + Math.sin(t + i) * 2, 'rgba(40, 20, 50, .9)')
    if (mode === 'garden') flies.forEach((f) => put('*', f.x + Math.sin(t * .5 + f.p) * 5, f.y + Math.cos(t * .4 + f.p) * 3, `rgba(255, 240, 150, ${.25 + .75 * Math.abs(Math.sin(t * 1.3 + f.p))})`))
    if (mode === 'code') streams.forEach((s) => {
      s.y += s.v; if (s.y - s.n > 58) s.y = -Math.random() * 20
      for (let i = 0; i < s.n; i++) put(GLYPHS[(s.x * 7 + (s.y - i | 0) * 13 + (t * 3 | 0) * (i % 3 === 0)) % GLYPHS.length | 0], s.x, s.y - i, i === 0 ? '#eafff4' : `rgba(57, 255, 156, ${.8 - i / s.n * .75})`)
    })
    return mode === 'rain' ? Math.round(weather.flash * 10) / 10 : 0
  }
}

// The same trick on a photo.
export function photoPainter(canvas, img) {
  return ascii(canvas, 44, 48, (sx, W, H) => {
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight), w = img.naturalWidth * s, h = img.naturalHeight * s
    sx.filter = 'contrast(1.25) brightness(1.1)'; sx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h)
  })
}
