import { useEffect, useRef, useState } from 'react'
import { m, FLOORS, MALACH, UNDER_LESSONS } from './data.js'
import { Tabs, Lessons } from './parts.jsx'
import AngelGame from './AngelGame.jsx'

function Descend({ playAngels }) {
  const [at, setAt] = useState(0) // the floor you can see
  const [to, setTo] = useState(0) // the floor the lift is going to
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const ride = (i) => {
    if (i === to) return
    clearTimeout(timer.current)
    setTo(i)
    timer.current = setTimeout(() => setAt(i), 520) // the doors are shut by now
  }
  const f = FLOORS[at]
  return (
    <div className="descend">
      <div className="lift" role="group" aria-label="Choose a floor">
        {FLOORS.map((x, i) => <button key={x.n} aria-pressed={i === to} onClick={() => ride(i)}><b>{x.n}</b>{x.name}</button>)}
      </div>
      <div className={`shaft ${at !== to ? 'shut' : ''}`}>
        {f.video ? <video key={f.n} src={f.video} autoPlay muted loop playsInline /> : <img src={f.image} alt="A stone angel standing in the aisle of a candlelit chapel" />}
        <i className="door a" /><i className="door b" />
      </div>
      <div className="floor-text" aria-live="polite">
        <h3>{f.name}</h3>
        <p className="lead">{f.line}</p>
        <h4>The rule</h4><p>{f.rule}</p>
        <h4>{f.wip ? 'Where it stands' : 'How I built it'}</h4><p>{f.built}</p>
        {f.play && <button className="cta" onClick={playAngels}>Try the rule yourself</button>}
      </div>
    </div>
  )
}

function Malach() {
  const [i, setI] = useState(0)
  const x = MALACH[i]
  return (
    <div className="malach">
      <img key={i} src={x.image} alt={`MALACH: ${x.title}`} />
      <div><h3>MALACH</h3><p>He can’t see you. He goes to where the last sound was, listens, and moves on if you hold still. Early versions borrowed other people’s models. This one is my own.</p>
        <div className="looks">{MALACH.map((q, n) => <button key={q.title} aria-pressed={n === i} onClick={() => setI(n)}>{q.title}</button>)}</div><p>{x.text}</p></div>
    </div>
  )
}

function Trailer() {
  const [play, setPlay] = useState(false)
  return (
    <div className="ads">
      <div className="player tall">{play ? <video src={m('underneath-trailer.mp4')} autoPlay controls playsInline /> : <button onClick={() => setPlay(true)} aria-label="Play the trailer"><img src={m('underneath-poster.jpg')} alt="" /><span className="play2">Play with sound</span></button>}</div>
      <div className="ad-text"><h3>“Play it with your friends. If they are your friends.”</h3><p>A 44-second teaser for TikTok that goes down one floor at a time.</p><p className="warn">Loud, with jumpscares and some gore.</p><h4>How it was made</h4><p>Filmed from the browser mocks, so this is concept footage. A script plays each scene, records it, cuts it to the sound and mixes a score it writes itself.</p></div>
    </div>
  )
}

export default function Underneath({ here }) {
  const [tab, setTab] = useState('descend')
  return (
    <div className="app under">
      <header className="app-bar">
        <h2>The Underneath</h2>
        <Tabs list={[['descend', 'Go down'], ['angels', 'Don’t look away'], ['malach', 'The monster'], ['trailer', 'Teaser'], ['learned', 'What I learned']]} tab={tab} setTab={setTab} />
        <span className="status">In development</span>
      </header>
      <div className="app-body" key={tab}>
        {tab === 'descend' && <Descend playAngels={() => setTab('angels')} />}
        {tab === 'angels' && <AngelGame here={here} />}
        {tab === 'malach' && <Malach />}
        {tab === 'trailer' && <Trailer />}
        {tab === 'learned' && <Lessons list={UNDER_LESSONS} />}
      </div>
    </div>
  )
}
