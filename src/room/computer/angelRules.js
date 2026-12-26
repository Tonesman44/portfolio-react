// The weeping angels' one rule, cut down from Shared/AngelRules.luau: while you look at her she does not move at all.
// No drawing and no clock in here, so the same file can be played by a script (see angelRules.check.js).
export const LIFT = 22 // seconds the lift takes, same as in the game
export const VIEW = 0.62 // half of what you can see, in radians
const SPEED = 12.5, WAKE = 3, START = 205, REACH = 26

export const newGame = (random = Math.random) => {
  const turn = random() * Math.PI * 2
  // Five of them, let loose one by one, never in a neat clockwise order
  const order = [0, 2, 4, 1, 3]
  return {
    left: LIFT,
    state: 'playing',
    caughtBy: -1,
    angels: order.map((slot, i) => ({
      angle: turn + (slot / 5) * Math.PI * 2 + (random() - 0.5) * 0.4,
      dist: START,
      wake: i * WAKE,
      seen: false,
    })),
  }
}

const turnBetween = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))
export const seen = (angel, look) => turnBetween(angel.angle, look) < VIEW + Math.asin(Math.min(1, 9 / angel.dist))

export function step(game, look, dt) {
  if (game.state !== 'playing') return game
  game.left = Math.max(0, game.left - dt)
  game.angels.forEach((a, i) => {
    a.seen = seen(a, look)
    if (a.wake > 0) { a.wake -= dt; return }
    if (a.seen) return
    a.dist -= SPEED * dt
    if (a.dist <= REACH && game.state === 'playing') { game.state = 'caught'; game.caughtBy = i }
  })
  if (game.left === 0 && game.state === 'playing') game.state = 'out'
  return game
}
