import { useRef, useState } from 'react'
import { m, CHAPTERS, REBUILT, ADS, BOZO_LESSONS } from './data.js'
import { Tabs, Lessons } from './parts.jsx'

const stamp = (t) => { const s = Math.round(t); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }

function Update() {
  const video = useRef(null)
  const [now, setNow] = useState(-1)
  const go = (i) => { const v = video.current; v.currentTime = CHAPTERS[i].at; setNow(i); v.play().catch(() => {}) }
  const c = CHAPTERS[now]
  return (
    <div className="update">
      <div>
        <video ref={video} src={m('bozo-huge-update.mp4')} poster={m('bozo-update-poster.jpg')} controls muted playsInline preload="metadata"
          onTimeUpdate={(e) => setNow(CHAPTERS.findLastIndex((x) => x.at <= e.currentTarget.currentTime + 0.05))} />
        <p className="under-video">{c ? c.text : 'The December update, in 93 seconds. Pick a part to jump to it.'}</p>
      </div>
      <ol className="chapters">
        {CHAPTERS.map((x, i) => <li key={x.title}><button aria-current={i === now} onClick={() => go(i)}><time>{stamp(x.at)}</time>{x.title}</button></li>)}
      </ol>
    </div>
  )
}

function Rebuilt() {
  const [who, setWho] = useState(0)
  const [cut, setCut] = useState(50)
  const f = REBUILT[who]
  return (
    <div className="rebuilt">
      <div className="wipe" style={{ '--cut': `${cut}%` }}>
        <img src={m(`${f.id}-after.jpg`)} alt={`${f.name} after the rebuild`} />
        <img className="old" src={m(`${f.id}-before.jpg`)} alt={`${f.name} before the rebuild`} />
        <span className="l">Before</span><span className="r">After</span><i aria-hidden="true" />
        <input type="range" min="0" max="100" value={cut} aria-label={`Compare ${f.name} before and after`} onChange={(e) => setCut(+e.target.value)} />
      </div>
      <div>
        <h3>Same fighter, sculpted</h3>
        <p>The first roster was put together from blocks. For this update I rebuilt all of them in Blender: new bodies, new poses, and an entrance for each one.</p>
        <p>Drag across the picture to compare.</p>
        <div className="who">{REBUILT.map((x, i) => <button key={x.id} aria-pressed={i === who} onClick={() => { setWho(i); setCut(50) }}><img src={m(`${x.id}-after.jpg`)} alt="" />{x.name}</button>)}</div>
      </div>
    </div>
  )
}

function Ads() {
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(false)
  const ad = ADS[i]
  return (
    <div className="ads">
      <div className="ad-list">{ADS.map((x, n) => (
        <button key={x.id} aria-current={n === i} onClick={() => { setI(n); setPlay(false) }}><img src={x.poster} alt="" /><span><b>{x.title}</b>{x.kind}</span></button>
      ))}</div>
      <div className={ad.tall ? 'player tall' : 'player'}>
        {play ? <video key={ad.id} src={ad.src} autoPlay controls playsInline /> : <button onClick={() => setPlay(true)} aria-label={`Play ${ad.title}`}><img src={ad.poster} alt="" /><span className="play2">Play with sound</span></button>}
      </div>
      <div className="ad-text"><h3>{ad.title}</h3><p>{ad.text}</p><h4>How it was made</h4><p>{ad.made}</p></div>
    </div>
  )
}

export default function BozoBash({ p }) {
  const [tab, setTab] = useState('update')
  return (
    <div className="app bozo">
      <header className="app-bar">
        <h2><span>Bozo</span> <span>Bash</span></h2>
        <Tabs list={[['update', 'The huge update'], ['rebuilt', 'Before and after'], ['ads', 'The ads'], ['built', 'How it’s built'], ['learned', 'What I learned']]} tab={tab} setTab={setTab} />
        <a className="cta" href={p.links[0].href} target="_blank" rel="noreferrer">Play on Roblox ↗</a>
      </header>
      <div className="app-body" key={tab}>
        {tab === 'update' && <Update />}
        {tab === 'rebuilt' && <Rebuilt />}
        {tab === 'ads' && <Ads />}
        {tab === 'built' && (
          <div className="halves">
            <div><dl className="facts"><div><dt>24</dt><dd>fighters</dd></div><div><dt>7</dt><dd>arenas to vote for</dd></div><div><dt>5</dt><dd>game modes</dd></div><div><dt>80K+</dt><dd>lines of Luau</dd></div></dl>{p.framework.map((f) => <p key={f}>{f}</p>)}</div>
            <div><h4>The parts I’m proud of</h4><ul>
              <li>The server checks every hit, purchase and roll, so a changed client can’t cheat.</li>
              <li>Bots fill empty matches, and go easy on you in your first three rounds.</li>
              <li>Phones get their own controls, with one big button to get back on the stage.</li>
              <li>My own Studio plugin files every imported model by itself.</li>
              <li>A tool finds the loud moments in a recording and cuts them into clips.</li>
            </ul><h4>Made with</h4><p>{p.stack.join(', ')}, Blender</p></div>
          </div>
        )}
        {tab === 'learned' && <Lessons list={BOZO_LESSONS} />}
      </div>
    </div>
  )
}
