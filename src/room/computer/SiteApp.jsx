import { useEffect, useState } from 'react'
import { caseStudies } from '../../data/caseStudies.js'
import { Tabs } from './parts.jsx'

/* The three websites open in a browser window: same data as the rest of the portfolio. */
export default function SiteApp({ p, arrowsRef }) {
  const [tab, setTab] = useState('site')
  const [n, setN] = useState(0)
  const [part, setPart] = useState(0)
  const slides = p.media.slides.filter((s) => s.image), s = slides[n]
  const cs = caseStudies[p.slug], x = cs?.parts[part]
  const step = (d) => setN((n + d + slides.length) % slides.length)
  // The arrow keys turn pages while the screenshots are showing
  const count = slides.length
  useEffect(() => {
    if (tab !== 'site') return
    arrowsRef.current = (d) => { setN((v) => (v + d + count) % count); return true }
    return () => { arrowsRef.current = null }
  }, [arrowsRef, tab, count])
  const tabs = [['site', 'Look around'], ['about', 'About'], ...(cs ? [['case', 'Case study']] : [])]
  return (
    <div className="app web">
      <header className="app-bar"><h2>{p.title}</h2><Tabs list={tabs} tab={tab} setTab={setTab} /><a className="cta" href={p.links[0].href} target="_blank" rel="noreferrer">{p.links[0].label} ↗</a></header>
      {tab === 'site' && (
        <div className="app-body browse">
          <div className="browser">
            <div className="url"><button aria-label="Previous page" onClick={() => step(-1)}>‹</button><button aria-label="Next page" onClick={() => step(1)}>›</button><span>{p.media.host}{s.path}</span></div>
            <div className="page" key={s.image}><img src={s.image} alt={s.title} /></div>
          </div>
          <div className="pages">
            {slides.map((q, i) => <button key={q.title} aria-current={i === n} onClick={() => setN(i)}><b>{q.title}</b>{i === n && <span>{q.caption}</span>}</button>)}
          </div>
        </div>
      )}
      {tab === 'about' && (
        <div className="app-body halves">
          <div><p className="lead">{p.summary}</p>{p.framework?.map((f) => <p key={f}>{f}</p>)}</div>
          <div><h4>What I built</h4><ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul><h4>Made with</h4><p>{p.stack.join(', ')}</p></div>
        </div>
      )}
      {tab === 'case' && (
        <div className="app-body case">
          <Tabs list={cs.parts.map((q, i) => [i, q.tab])} tab={part} setTab={setPart} />
          <div className="halves">
            <div><h4>The problem</h4><p>{x.problem}</p><h4>What I built</h4><ul>{x.solution.map((q) => <li key={q}>{q}</li>)}</ul><h4>Result</h4><p>{x.result}</p></div>
            <figure className="code"><figcaption>{x.code.file}</figcaption><pre>{x.code.text}</pre></figure>
          </div>
        </div>
      )}
    </div>
  )
}
