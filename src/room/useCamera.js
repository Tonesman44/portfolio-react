import { useEffect, useRef } from 'react'
import { SPOTS } from './content.js'

// One spring drives every camera move. Critically damped: it eases in and out and never overshoots.
const K = 11, DAMP = 2 * Math.sqrt(K)
const NARROW = 900 // below this width a spot is allowed to be wider than the screen, and you drag across it
const clamp = (v, lim) => Math.max(-lim, Math.min(lim, v))

/* Works out how to look at a spot:
   - d: how far back the camera stands so the spot fits the screen. On a phone, fitting a wide
     spot would make it unreadable, so it may run up to 3.4 screens wide instead.
   - right/down: the directions a drag slides the camera, across the face of the spot.
   - lim: how far it may slide (world units), or how far the head may turn in the room view (degrees). */
function frameFor(id, P) {
  const s = SPOTS[id], vw = innerWidth, vh = innerHeight, q = window.roomScale || 1, narrow = vw / q < NARROW
  const fw0 = s.fw || .8, fw = fw0 * (!narrow ? 1 : id === 'room' ? 2.4 : 3.4), fh = s.fh || .72
  // Never back the camera out through the opposite wall
  const d = Math.min(s.max || 1e9, s.min ? P * s.h / s.min : 1e9, P * Math.max(s.w / (vw * fw), s.h / (vh * fh)))
  const turn = new DOMMatrix().rotateAxisAngleSelf(0, 1, 0, -s.b).rotateAxisAngleSelf(1, 0, 0, -s.a)
  const axis = (x, y, z) => { const p = turn.transformPoint({ x, y, z }); return [p.x, p.y, p.z] }
  const unit = d / P // world units covered by one screen pixel at the spot
  const lim = id === 'room'
    ? { x: narrow ? 70 : 28, y: narrow ? 16 : 8 }
    // Nothing to slide when the spot already fits; on a phone, a little extra so the caption never hides the last line
    : { x: Math.max(0, ((s.pw || s.w) - vw * unit * fw0) / 2), y: Math.max(0, ((s.ph || s.h) - vh * unit * fh) / 2) + (narrow ? 70 * q * unit : 0) }
  return { s, d, unit, lim, back: axis(0, 0, 1), right: axis(1, 0, 0), down: axis(0, 1, 0) }
}

/* Moves the world so the camera sits at the spot named `at`.
   Runs outside React: one requestAnimationFrame loop writes a transform straight to the DOM.
   Dragging looks around the room, or slides across a spot that is bigger than the screen.
   `tick(seconds)` is called about 15 times a second for anything else that animates (the window). */
export function useCamera({ sceneRef, worldRef, at, tick }) {
  const state = useRef(null)
  const tickRef = useRef(tick)
  useEffect(() => { tickRef.current = tick })

  useEffect(() => {
    const scene = sceneRef.current, world = worldRef.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const st = state.current = { P: 1000, at: 'room', fresh: true, pan: { x: 0, y: 0 }, s: [0, 150, 4300, 0, 0], v: [0, 0, 0, 0, 0], t: [0, 0, 0, 0, 0], mouse: { x: 0, y: 0, sx: 0, sy: 0 } } // x, y, z, tilt, turn

    st.aim = () => {
      const { s, d, lim, back, right, down } = st.frame, pan = st.pan
      pan.x = clamp(pan.x, lim.x); pan.y = clamp(pan.y, lim.y)
      st.t = st.at === 'room'
        ? [s.t[0] + d * back[0], s.t[1] + d * back[1], s.t[2] + d * back[2], s.a + pan.y, s.b + pan.x]
        : [0, 1, 2].map((i) => s.t[i] + d * back[i] + pan.x * right[i] + pan.y * down[i]).concat(s.a, s.b)
    }
    st.layout = () => {
      st.P = Math.max(innerWidth * .72, innerHeight * 1.15)
      scene.style.perspective = st.P + 'px'
      st.frame = frameFor(st.at, st.P)
      // Arriving somewhere wider than the screen starts at its top left, where reading starts
      if (st.fresh) { st.fresh = false; st.pan = st.at === 'room' ? { x: 0, y: 0 } : { x: -st.frame.lim.x, y: -st.frame.lim.y } }
      st.aim()
      if (reduce) { st.s = [...st.t]; st.v.fill(0) }
    }
    st.layout()
    // Start outside the doorway at eye level, already moving, so the first thing you do is walk in
    if (!reduce) st.v[2] = -900

    let raf, last = performance.now(), clock = 0, shown = ''
    const r = (n) => Math.round(n * 100) / 100
    const frame = (now) => {
      // Advance in small fixed steps, so a slow frame moves the camera further instead of slowing it down
      const dt = Math.min((now - last) / 1000, .25); last = now
      for (let left = dt; left > 0; left -= 1 / 120) {
        const h = Math.min(left, 1 / 120)
        for (let i = 0; i < 5; i++) {
          st.v[i] += (-K * (st.s[i] - st.t[i]) - DAMP * st.v[i]) * h
          st.s[i] += st.v[i] * h
        }
      }
      const m = st.mouse
      m.sx += (m.x - m.sx) * Math.min(1, dt * 4)
      m.sy += (m.y - m.sy) * Math.min(1, dt * 4)
      const sway = st.at === 'room' ? 1 : 0 // no mouse sway close up, for the same reason
      // The room view is never perfectly still. Close up it must be: the browser only redraws text
      // sharply once the picture stops moving, so nothing drifts while you are reading.
      const breathe = reduce || st.at !== 'room' ? 0 : Math.sin(now / 2600) * .12
      const [x, y, z, a, b] = st.s
      const next = `translateZ(${st.P}px) rotateX(${r(a - m.sy * 1.4 * sway + breathe)}deg) rotateY(${r(b + m.sx * 2.2 * sway)}deg) translate3d(${r(-x - m.sx * 40 * sway)}px,${r(-y)}px,${r(-z)}px)`
      if (next !== shown) world.style.transform = shown = next
      if (now - clock > (reduce ? 400 : 66)) { clock = now; tickRef.current?.(now / 1000) }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    // Drag: the picture follows the finger. A drag must not also count as a click on what was under it.
    let drag = null, dragged = false
    const onDown = (e) => {
      if (e.button !== 0 || e.target.closest('video, input, a, .arena')) return
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false }
      dragged = false
    }
    const onMove = (e) => {
      if (drag && e.pointerId === drag.id) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y
        if (!drag.moved && Math.hypot(dx, dy) < 8 * (window.roomScale || 1)) return
        drag.moved = dragged = true
        drag.x = e.clientX; drag.y = e.clientY
        if (st.at === 'room') { st.pan.x -= dx * .16; st.pan.y += dy * .08 }
        else { st.pan.x -= dx * st.frame.unit; st.pan.y -= dy * st.frame.unit }
        st.aim()
        scene.classList.add('dragging')
      } else if (hover && e.pointerType === 'mouse') {
        st.mouse.x = e.clientX / innerWidth * 2 - 1; st.mouse.y = e.clientY / innerHeight * 2 - 1
      }
    }
    const onUp = () => { drag = null; scene.classList.remove('dragging') }
    const onClick = (e) => { if (dragged) { dragged = false; e.stopPropagation(); e.preventDefault() } }
    const hover = matchMedia('(hover: hover)').matches && !reduce
    scene.addEventListener('pointerdown', onDown)
    scene.addEventListener('click', onClick, true)
    addEventListener('pointermove', onMove)
    addEventListener('pointerup', onUp)
    addEventListener('pointercancel', onUp)
    addEventListener('resize', st.layout)
    return () => {
      cancelAnimationFrame(raf)
      scene.removeEventListener('pointerdown', onDown)
      scene.removeEventListener('click', onClick, true)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerup', onUp)
      removeEventListener('pointercancel', onUp)
      removeEventListener('resize', st.layout)
    }
  }, [sceneRef, worldRef])

  useEffect(() => {
    const st = state.current
    st.at = at
    st.fresh = true
    st.layout()
  }, [at])
}
