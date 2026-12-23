import { useEffect, useState } from 'react'
import { projects } from '../data/projects.js'
import { caseStudies } from '../data/caseStudies.js'
import { Out } from './Plane.jsx'

// Reels become a cover, the clips, and any titled stills; slide decks keep only real screenshots.
const slidesOf = (p) => p.media.type === 'reel'
  ? [{ image: p.media.cover, title: p.title, caption: p.tagline }, ...p.media.clips.map((c) => ({ image: c.poster, title: c.title, caption: c.caption, video: c.src, sound: c.sound })),
    ...(p.media.stills || []).filter((s) => s.caption).map((s) => ({ image: s.src, title: s.title, caption: s.caption }))]
  : p.media.slides.filter((s) => s.image)

const Stats = ({ list }) => (
  <div className="stats">{list.map((s) => <div key={s.label}><b>{s.n}{s.suffix || ''}</b><span>{s.label}</span></div>)}</div>
)
const Chips = ({ list }) => <div className="chips">{list.map((s) => <span key={s}>{s}</span>)}</div>

function Screens({ p, n, setN, playing, setPlaying }) {
  const slides = slidesOf(p), s = slides[n]
  const step = (d) => { setN((n + d + slides.length) % slides.length); setPlaying(false) }
  return (
    <>
      <div className="shot">
        {playing && s.video
          ? <video src={s.video} poster={s.image} controls autoPlay muted={!s.sound} playsInline />
          : <img src={s.image} alt={s.title} />}
        {!playing && s.video && <button className="play" onClick={() => setPlaying(true)}>▶ {s.sound ? 'Play trailer' : 'Play clip'}</button>}
        <button className="arrow prev" aria-label="Previous screen" onClick={() => step(-1)}>‹</button>
        <button className="arrow next" aria-label="Next screen" onClick={() => step(1)}>›</button>
      </div>
      <div className="strip">
        {slides.map((x, i) => (
          <button key={x.image} aria-current={i === n} aria-label={x.title} onClick={() => { setN(i); setPlaying(false) }}>
            <img src={x.image} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <div className="cap"><div><b>{s.title}</b><span>{s.caption}</span></div><em>{n + 1} / {slides.length}</em></div>
    </>
  )
}

function Built({ p }) {
  const cs = caseStudies[p.slug]
  return (
    <>
      <div className="k">How it’s built</div>
      {p.framework.map((f) => <p key={f}>{f}</p>)}
      {cs ? (
        <>
          <div className="archrow">
            {cs.architecture.map((node) => <div key={node.name}><b>{node.name}</b><span>{node.detail}</span></div>)}
            <div className="side"><b>{cs.sidecar.name}</b><span>{cs.sidecar.detail}</span></div>
          </div>
          <Stats list={cs.footer} />
        </>
      ) : <Chips list={p.stack} />}
    </>
  )
}

function CaseStudy({ p, part, setPart }) {
  const cs = caseStudies[p.slug], x = cs.parts[part]
  return (
    <>
      <div className="parts" role="tablist">
        {cs.parts.map((q, i) => <button key={q.tab} role="tab" aria-selected={i === part} onClick={() => setPart(i)}>0{i + 1} {q.tab}</button>)}
      </div>
      <div className="casegrid">
        <div>
          <h4>The problem</h4><p>{x.problem}</p>
          <h4>What I built</h4><ul>{x.solution.map((s) => <li key={s}>{s}</li>)}</ul>
          <h4>Result</h4><p>{x.result}</p>
        </div>
        <figure className="codeblock"><figcaption><span>{x.code.file}</span><span>{x.code.lang}</span></figcaption><pre>{x.code.text}</pre></figure>
      </div>
    </>
  )
}

/* The computer on the desk: a small app over the real project data.
   `arrowsRef` lets the room hand the left/right keys to the gallery while it is showing. */
export default function Monitor({ arrowsRef }) {
  const [pi, setPi] = useState(0)
  const [tab, setTab] = useState('screens')
  const [n, setN] = useState(0)
  const [part, setPart] = useState(0)
  const [playing, setPlaying] = useState(false)

  const p = projects[pi]
  const tabs = [['screens', 'Screens'], ['overview', 'Overview'], ['highlights', 'Highlights'], ...(p.framework ? [['built', 'How it’s built']] : []), ...(caseStudies[p.slug] ? [['case', 'Case study']] : [])]
  const shown = tabs.some((t) => t[0] === tab) ? tab : 'screens' // a project without a case study falls back to its screens

  useEffect(() => {
    arrowsRef.current = (d) => {
      if (shown !== 'screens') return false
      const count = slidesOf(p).length
      setN((v) => (v + d + count) % count); setPlaying(false)
      return true
    }
    return () => { arrowsRef.current = null }
  }, [arrowsRef, shown, p])

  const pick = (i) => { setPi(i); setN(0); setPart(0); setPlaying(false) }

  return (
    <>
      <div className="bar"><i /><i /><i />~/antonio/projects<span>{projects.length} projects</span></div>
      <div className="os">
        <nav>
          {projects.map((x, i) => <button key={x.slug} aria-current={i === pi} onClick={() => pick(i)}><b>{x.title}</b><span>{x.kicker}</span></button>)}
        </nav>
        <div className="main">
          <div className="tabs" role="tablist">
            {tabs.map(([k, label]) => <button key={k} role="tab" aria-selected={k === shown} onClick={() => { setTab(k); setPlaying(false) }}>{label}</button>)}
          </div>
          <div className={`pane pane-${shown}`}>
            {shown === 'screens' && <Screens p={p} n={n} setN={setN} playing={playing} setPlaying={setPlaying} />}
            {shown === 'overview' && (
              <>
                <div className="k">{p.kicker} · {p.context}</div><h3>{p.title}</h3><p>{p.summary}</p>
                {p.stats && <Stats list={p.stats} />}
                <div className="links">{p.links.map((l) => <Out key={l.href} href={l.href}>{l.label} ↗</Out>)}</div>
              </>
            )}
            {shown === 'highlights' && (
              <>
                <div className="k">What I built</div><h3>{p.title}</h3>
                <ul className="checks">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                <Chips list={p.stack} />
              </>
            )}
            {shown === 'built' && <Built p={p} />}
            {shown === 'case' && <CaseStudy p={p} part={part} setPart={setPart} />}
          </div>
        </div>
      </div>
    </>
  )
}
