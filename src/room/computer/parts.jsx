import { useState } from 'react'

export function Tabs({ list, tab, setTab }) {
  return (
    <div className="tabs2" role="tablist">
      {list.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>)}
    </div>
  )
}

/* Small pictures of the evidence behind a lesson */
const Punch = () => (
  <figure className="ev">
    <figcaption>Seconds until a returning player’s first punch</figcaption>
    <div className="range"><span>Before</span><i><b style={{ left: '60%', width: '37.5%' }} className="bad">48 to 78</b></i></div>
    <div className="range"><span>Now</span><i><b style={{ left: '25%', width: '27.5%' }}>20 to 42</b></i></div>
    <div className="axis"><u style={{ left: 0 }}>0</u><u style={{ left: '25%' }}>20</u><u style={{ left: '50%' }}>40</u><u style={{ left: '75%' }}>60</u><u style={{ left: '100%' }}>80</u></div>
    <small>Added up from the timers in the code, not measured on players.</small>
  </figure>
)
const Funnel = () => (
  <figure className="ev"><figcaption>The seven steps it counts</figcaption>
    <ol className="steps">{['Loaded', 'Moved', 'First hit', 'First KO', 'Capsule', 'First match', 'Second match'].map((s) => <li key={s}>{s}</li>)}</ol>
  </figure>
)
const Depth = () => (
  <figure className="ev"><figcaption>How far down things were</figcaption>
    <div className="depth"><span style={{ top: 0 }}>0, the lobby</span><span className="kill" style={{ top: '50%' }}>500, Roblox deletes you here</span><span style={{ top: '100%' }}>1,000, where I had put the map</span></div>
  </figure>
)
const Angel = () => (
  <figure className="ev"><figcaption>The scripted player on the chapel floor</figcaption>
    <div className="pair"><div><b>4</b>times caught when it never looks back</div><div><b>0</b>times caught when it looks back every 1.4 seconds</div></div>
  </figure>
)
const Size = () => (
  <figure className="ev"><figcaption>The same game, two file formats</figcaption>
    <div className="range"><span>Text</span><i><b style={{ left: 0, width: '100%' }} className="bad">59 MB</b></i></div>
    <div className="range"><span>Binary</span><i><b style={{ left: 0, width: '3.9%' }} /><s>2.3 MB</s></i></div>
  </figure>
)
const EVIDENCE = { punch: Punch, funnel: Funnel, depth: Depth, angel: Angel, size: Size }

export function Lessons({ list }) {
  const [i, setI] = useState(0)
  const x = list[i], Ev = EVIDENCE[x.chart]
  return (
    <div className="lessons">
      <div className="lesson-list" role="tablist" aria-orientation="vertical">
        {list.map((l, n) => <button key={l.title} role="tab" aria-selected={n === i} onClick={() => setI(n)}>{l.title}</button>)}
      </div>
      <article key={i}>
        <h3>{x.title}</h3>
        <h4>What happened</h4><p>{x.happened}</p>
        <h4>What I do now</h4><p>{x.now}</p>
        {Ev && <Ev />}
      </article>
    </div>
  )
}
