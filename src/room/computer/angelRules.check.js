// node src/room/computer/angelRules.check.js : plays the little game 500 times each way.
import { newGame, step, LIFT } from './angelRules.js'

const play = (choose) => {
  const g = newGame(); let look = 0, t = 0
  while (g.state === 'playing') { look = choose(g, look, t); step(g, look, 1 / 30); t += 1 / 30 }
  return g.state === 'out'
}
const rate = (choose) => Array.from({ length: 500 }, () => play(choose)).filter(Boolean).length / 5

const never = rate(() => 0)
const spin = rate((g, l, t) => t * 2)
let next = 0, target = 0
const careful = rate((g, l, t) => { // looks at the nearest one, changes its mind every 0.7 s like a person
  if (t < next - 1) next = 0
  if (t >= next) { target = g.angels.reduce((a, b) => (b.dist < a.dist ? b : a)).angle; next = t + 0.7 }
  return target
})
console.log(`lift ${LIFT}s | gets out: never turning ${never}%, spinning ${spin}%, watching the nearest ${careful}%`)
if (never > 0 || careful < 80) throw new Error('The game is too easy or too hard')
