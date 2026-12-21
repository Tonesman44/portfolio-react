import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-600.css'
import './room.css'
import { site } from '../data/site.js'
import { viewOnce } from '../lib/visits.js'
import { LEVEL, ORDER, SCENES, SKILLS, SPOTS, THEMES, THEME_SCENE } from './content.js'
import { windowPainter } from './codeArt.js'
import { useCamera } from './useCamera.js'
import World from './World.jsx'

const fromHash = () => { const id = location.hash.slice(1); return SPOTS[id] ? id : 'room' }

// The intro is plain HTML in index.html (a pair of closed doors), so it covers the page until the
// room is drawn. Opening them is one class; the camera walks in through them at the same time.
function liftCurtain() {
  const el = document.getElementById('curtain')
  if (!el) return
  const lift = () => {
    el.classList.add('curtain--go')
    setTimeout(() => el.remove(), 1700)
  }
  // Two frames so the room is painted under the curtain first; the timer covers a background tab.
  requestAnimationFrame(() => requestAnimationFrame(lift))
  setTimeout(lift, 400)
}

/* The whole portfolio as one room. `at` is the spot the camera is looking at; everything else
   (which project is open, which book is picked) lives in the piece that owns it. */
export default function Room() {
  const [at, setAt] = useState(fromHash)
  const [theme, setTheme] = useState('rain')
  const [scenePick, setScenePick] = useState(null) // null = the view that comes with the theme
  const [skill, setSkill] = useState(null)
  const scene = scenePick || THEME_SCENE[theme]

  const sceneRef = useRef(null), worldRef = useRef(null), canvasRef = useRef(null)
  const paint = useRef(null), sceneNow = useRef(scene), flash = useRef(0), arrows = useRef(null)
  useEffect(() => { sceneNow.current = scene }, [scene])

  // Redraw the window about 15 times a second. Lightning brightens the patch of floor under the window
  // through --flash, set on that one element: set on the whole room it restyles every surface, and
  // phones flicker.
  const spill = useRef(null)
  const tick = useCallback((t) => {
    if (!paint.current && canvasRef.current) paint.current = windowPainter(canvasRef.current)
    const f = paint.current?.(t, sceneNow.current) ?? 0
    if (f === flash.current) return
    flash.current = f
    spill.current ??= worldRef.current.querySelector('.spill')
    spill.current?.style.setProperty('--flash', f)
  }, [])
  useCamera({ sceneRef, worldRef, at, tick })

  const go = useCallback((id) => {
    const next = SPOTS[id] ? id : 'room'
    setAt(next)
    setSkill(null)
    history.replaceState(null, '', next === 'room' ? location.pathname + location.search : '#' + next)
    viewOnce(next === 'room' ? '/' : '/' + next)
  }, [])

  // The theme lives on <html> so the page background behind the room changes with it.
  // Set before the first paint, or every surface would fade in from black.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.add('room-on')
    root.dataset.theme = theme
    return () => { root.classList.remove('room-on'); delete root.dataset.theme }
  }, [theme])

  // Stand-ins for media queries: widths are measured in real screen pixels (see --q in index.html)
  useLayoutEffect(() => {
    const root = document.documentElement
    const size = () => {
      const w = innerWidth / (window.roomScale || 1)
      root.classList.toggle('w-mid', w <= 1180)
      root.classList.toggle('w-small', w <= 700)
    }
    size()
    addEventListener('resize', size)
    return () => { removeEventListener('resize', size); root.classList.remove('w-mid', 'w-small') }
  }, [])

  useEffect(() => { liftCurtain() }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') return go('room')
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
      if (!step || e.target.closest?.('input, textarea, video')) return
      if (at === 'projects' && arrows.current?.(step)) return // the gallery takes the arrows while it is open
      go(ORDER[(ORDER.indexOf(at) + step + ORDER.length) % ORDER.length])
    }
    const onHash = () => { setAt(fromHash()); setSkill(null) }
    addEventListener('keydown', onKey)
    addEventListener('hashchange', onHash)
    return () => { removeEventListener('keydown', onKey); removeEventListener('hashchange', onHash) }
  }, [at, go])

  const nextScene = useCallback(() => {
    const keys = Object.keys(SCENES)
    setScenePick(keys[(keys.indexOf(sceneNow.current) + 1) % keys.length])
  }, [])
  // One crossfade of the whole page where the browser supports it; an instant swap elsewhere.
  const pickTheme = (name) => {
    if (name === theme) return
    const swap = () => { setTheme(name); setScenePick(null) }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !calm) document.startViewTransition(() => flushSync(swap))
    else swap()
  }

  const picked = at === 'skills' && skill != null ? SKILLS[skill] : null
  const title = picked ? `${picked.name} · ${LEVEL[picked.level]}` : SPOTS[at].title
  const text = picked ? picked.used : SPOTS[at].text

  // Clicking empty space steps back to the room; clicks inside the spot you are at stay there.
  const onSceneClick = (e) => { if (at !== 'room' && !e.target.closest('.place.is-here')) go('room') }

  return (
    <div className="room" data-at={at}>
      <div className="scene" ref={sceneRef} onClick={onSceneClick}>
        <div className="world" ref={worldRef}>
          <World at={at} go={go} theme={theme} canvasRef={canvasRef} nextScene={nextScene} skill={skill} pickSkill={setSkill} arrows={arrows} />
        </div>
      </div>
      <div className="vignette" />

      <header className="hud brand">
        <h1>{site.name}</h1>
        <p>{site.role} · {site.company}</p>
      </header>
      {at !== 'room' && <button className="hud back pill" onClick={() => go('room')}>← Back to room</button>}

      <div className="hud caption pill" aria-live="polite">
        <b>{title}</b><span>{text}</span>
        {at === 'window' && (
          <div className="extra">
            {Object.entries(SCENES).map(([k, label]) => <button key={k} aria-pressed={k === scene} onClick={() => setScenePick(k)}>{label}</button>)}
          </div>
        )}
      </div>

      <div className="hud themes pill" role="group" aria-label="Theme">
        {Object.entries(THEMES).map(([k, label]) => <button key={k} aria-pressed={k === theme} onClick={() => pickTheme(k)}>{label}</button>)}
      </div>

      <nav className="hud dock pill" aria-label="Places in the room">
        {ORDER.map((id) => <button key={id} aria-current={id === at} onClick={() => go(id)}>{SPOTS[id].label}</button>)}
      </nav>

      <a className="hud classic" href="?classic">Classic site</a>
    </div>
  )
}
