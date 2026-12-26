import { useEffect, useRef, useState } from 'react'
import { newGame, step, VIEW, LIFT } from './angelRules.js'
import { m } from './data.js'

const W = 600, H = 470, CX = W / 2, CY = H / 2

function draw(ctx, game, look) {
  ctx.fillStyle = '#060a0a'; ctx.fillRect(0, 0, W, H)
  // Chapel floor
  for (let y = 0; y < H; y += 47) for (let x = 0; x < W; x += 50) { ctx.fillStyle = (x / 50 + y / 47) % 2 ? '#0d1413' : '#090f0e'; ctx.fillRect(x, y, 50, 47) }
  // What you can see
  const g = ctx.createRadialGradient(CX, CY, 10, CX, CY, 300)
  g.addColorStop(0, 'rgba(255, 196, 120, .62)'); g.addColorStop(.6, 'rgba(255, 176, 92, .22)'); g.addColorStop(1, 'rgba(255, 176, 92, 0)')
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(CX, CY); ctx.arc(CX, CY, 330, look - VIEW, look + VIEW); ctx.fill()
  game.angels.forEach((a, i) => {
    const near = 1 - a.dist / 205
    ctx.save()
    ctx.translate(CX + Math.cos(a.angle) * a.dist, CY + Math.sin(a.angle) * a.dist)
    ctx.rotate(a.angle + Math.PI / 2)
    ctx.globalAlpha = a.seen ? 1 : a.wake > 0 ? .28 : .42 + near * .4
    ctx.fillStyle = game.caughtBy === i ? '#ff3b3b' : a.seen ? '#f1e3c6' : near > .55 ? '#d8574a' : '#7f9a94'
    ctx.beginPath(); ctx.ellipse(-12, 2, 5, 15, .5, 0, 7); ctx.ellipse(12, 2, 5, 15, -.5, 0, 7); ctx.fill() // wings
    ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill()
    ctx.restore()
  })
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(CX, CY, 9, 0, 7); ctx.fill()
}

export default function AngelGame({ here }) {
  const canvas = useRef(null), look = useRef(-Math.PI / 2), keys = useRef(0), game = useRef(null)
  const [state, setState] = useState('ready')
  const [left, setLeft] = useState(LIFT)

  useEffect(() => {
    const ctx = canvas.current.getContext('2d')
    if (!game.current) game.current = newGame()
    if (state !== 'playing' || !here) { // walking away pauses it
      draw(ctx, game.current, look.current); return }
    let frame, last = performance.now()
    const tick = (t) => {
      look.current += keys.current * Math.min(.5, (t - last) / 1000) * 3.6
      // Small fixed steps, so slow frames never slow the clock; a long gap (a hidden tab) counts as half a second
      for (let dt = Math.min(.5, (t - last) / 1000); dt > 0; dt -= .05) step(game.current, look.current, Math.min(dt, .05))
      last = t
      draw(ctx, game.current, look.current)
      setLeft(Math.ceil(game.current.left))
      if (game.current.state !== 'playing') setState(game.current.state)
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [state, here])

  const start = () => { game.current = newGame(); setLeft(LIFT); setState('playing'); canvas.current.focus() }
  // offsetX is measured on the canvas itself, so this keeps working when the monitor is turned in 3D
  const aim = (e) => {
    const c = canvas.current, x = e.nativeEvent.offsetX / c.clientWidth * W - CX, y = e.nativeEvent.offsetY / c.clientHeight * H - CY
    look.current = Math.atan2(y, x)
  }
  const key = (d) => (e) => {
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
    if (dir) { e.preventDefault(); e.stopPropagation(); keys.current = d ? dir : 0 }
  }
  return (
    <div className="angels">
      <div className="arena">
        <canvas ref={canvas} width={W} height={H} tabIndex={0} aria-label="Chapel seen from above. Turn with the left and right arrow keys or the mouse." onPointerMove={aim} onPointerDown={aim} onKeyDown={key(true)} onKeyUp={key(false)} onBlur={() => { keys.current = 0 }} />
        {state === 'playing' && <output>{left}</output>}
        {state !== 'playing' && (
          <div className="over">
            {state === 'caught' && <img src={m('floor-chapel.jpg')} alt="" />}
            <h3>{state === 'ready' ? 'The lift takes 22 seconds' : state === 'out' ? 'The doors open. You got out.' : 'You looked away too long'}</h3>
            <p>{state === 'ready' ? 'Move your mouse to look around. They stand still while you look at them.' : state === 'out' ? 'You kept checking on all five of them.' : `The lift was ${left} ${left === 1 ? 'second' : 'seconds'} away.`}</p>
            <button className="cta" onClick={start}>{state === 'ready' ? 'Start' : 'Play again'}</button>
          </div>
        )}
      </div>
      <div className="floor-text">
        <h3>Don’t look away</h3>
        <p>A small version of floor 3, from above. Five angels, one rule, and the same 22 seconds.</p>
        <h4>In the real game</h4>
        <ul><li>Walls and pillars block your view.</li><li>If a teammate is looking at her, she stands still for you too.</li><li>Some of them pose as furniture until you take a tape.</li></ul>
        <h4>From AngelRules.luau</h4>
        <pre>{`-- One rule above all: while anybody
-- looks at her she does not move at all.
function AngelRules.seen(
  eyes: Eyes, x, z, r, h
): boolean`}</pre>
      </div>
    </div>
  )
}
