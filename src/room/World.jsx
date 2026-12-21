import { memo, useEffect, useRef } from 'react'
import { site } from '../data/site.js'
import { JOBS, LEVEL, SKILLS, SOUVENIRS, photos } from './content.js'
import { photoPainter } from './codeArt.js'
import { Cross, Out, Place, Plane, Tag } from './Plane.jsx'
import Monitor from './Monitor.jsx'

/* The room is 2600 wide (x from -1300 to 1300), 1700 tall (ceiling -850, floor 850) and
   2400 deep (back wall at z -2400, the open side at z 0). */

// Walls, floor and furniture that never change.
const Shell = memo(function Shell() {
  return (
    <>
      <Plane c="wall-back" z={-2400} w={2600} h={1700} k={4} />
      <Plane c="wall-side" x={-1300} z={-1200} w={2400} h={1700} ry={90} k={4} />
      <Plane c="wall-side right" x={1300} z={-1200} w={2400} h={1700} ry={-90} k={4} />
      <Plane c="ceil" y={-850} z={-1200} w={2600} h={2400} rx={-90} k={8} />
      <Plane c="floor" y={850} z={-1200} w={2600} h={2400} rx={90} k={3} />
      <Plane c="skirt" y={822} z={-2398} w={2600} h={56} />
      <Plane c="skirt" x={-1298} y={822} z={-1200} w={2400} h={56} ry={90} />
      <Plane c="skirt" x={1298} y={822} z={-1200} w={2400} h={56} ry={-90} />
      <Plane c="spill" x={-700} y={848} z={-1880} w={1300} h={1000} rx={90} k={4} />
      <Plane c="rug" x={-120} y={847} z={-1000} w={1500} h={900} rx={90} k={2} />
      <Plane c="shade" x={540} y={846} z={-1940} w={1500} h={1100} rx={90} k={6} />
      <Plane c="shade" x={-700} y={846} z={-2070} w={820} h={780} rx={90} k={6} />

      {/* Curtains */}
      <Plane c="rod" x={-700} y={-640} z={-2376} w={1340} h={16} />
      <Plane c="drape" x={-1262} y={-120} z={-2378} w={150} h={1030}><i /></Plane>
      <Plane c="drape" x={-138} y={-120} z={-2378} w={150} h={1030}><i style={{ animationDelay: '-3s' }} /></Plane>

      {/* Side table under the window: top, apron, four legs */}
      <Plane c="table-top" x={-700} y={560} z={-2090} w={620} h={600} rx={90} />
      <Plane c="table-face" x={-700} y={578} z={-1790} w={620} h={36} />
      <Plane c="table-face two" x={-1010} y={578} z={-2090} w={600} h={36} ry={90} />
      <Plane c="table-face two" x={-390} y={578} z={-2090} w={600} h={36} ry={90} />
      {[[-980, -1820], [-420, -1820], [-980, -2360], [-420, -2360]].map(([x, z]) => <Cross key={`${x}${z}`} c="leg" x={x} y={723} z={z} w={30} h={254} />)}

      {/* Picture ledge under the About frames */}
      <Plane c="ledge" x={560} y={-356} z={-2362} w={1260} h={76} rx={90} />
      <Plane c="ledge" x={560} y={-346} z={-2324} w={1260} h={20} />

      {/* Desk: top, apron, drawers on the right, a panel on the left. It stops short of the bookcase. */}
      <Plane c="desk-top" x={540} y={435} z={-1940} w={1240} h={900} rx={90} k={2} />
      <Plane c="desk-face" x={540} y={457} z={-1490} w={1240} h={44} />
      <Plane c="drawers" x={970} y={664} z={-1500} w={380} h={372}><i /><i /><i /></Plane>
      <Plane c="desk-face" x={780} y={664} z={-1940} w={880} h={372} ry={-90} />
      <Plane c="desk-face two" x={-78} y={642} z={-1940} w={900} h={415} ry={90} />
      <Plane c="desk-face two" x={1158} y={642} z={-1940} w={900} h={415} ry={90} />

      {/* On the desk */}
      <Plane c="base" x={540} y={433} z={-2290} w={340} h={170} rx={90} />
      <Plane c="stand" x={540} y={398} z={-2326} w={110} h={76} />
      <Plane c="kbd" x={540} y={432} z={-1780} w={400} h={140} rx={90} />
      <Plane c="mouse" x={800} y={432} z={-1780} w={62} h={100} rx={90} />
      <Cross c="lamp-arm" x={-30} y={300} z={-2290} w={12} h={270} />
      <Cross c="lamp-head" x={-30} y={150} z={-2290} w={190} h={110} />
      <Plane c="lamp-pool" x={90} y={433} z={-2080} w={640} h={560} rx={90} k={4} />

      {/* Bookcase sides and top */}
      <Plane c="side-panel" x={1260} y={-110} z={-600} w={80} h={1000} />
      <Plane c="side-panel" x={1260} y={-110} z={-2000} w={80} h={1000} ry={180} />
      <Plane c="side-panel" x={1260} y={-610} z={-1300} w={80} h={1400} rx={-90} />
    </>
  )
})

// The profile photo, with the same photo as text underneath (shown on hover).
function PhotoFrame({ theme }) {
  const img = useRef(null), canvas = useRef(null)
  useEffect(() => {
    const el = img.current
    let live = true
    const draw = () => {
      if (!live || !el.naturalWidth) return
      try { photoPainter(canvas.current, el)() } catch { canvas.current.style.display = 'none' }
    }
    draw()
    el.addEventListener('load', draw)
    document.fonts?.ready.then(draw)
    return () => { live = false; el.removeEventListener('load', draw) }
  }, [theme])
  return (
    <figure className="frame photo">
      <img ref={img} src={photos.profile} alt="Antonio Fabrizio" />
      <canvas ref={canvas} width="252" height="352" aria-hidden="true" />
      <figcaption>hover: photo → code</figcaption>
    </figure>
  )
}

const About = memo(function About({ theme }) {
  return (
    <>
      <PhotoFrame theme={theme} />
      <div className="frame">
        <h2>Engineer by day, operator by night</h2>
        <p>I’m a full stack engineer at Excellis Interactive and a 2026 graduate of Temple University. I work across the whole stack: .NET APIs, Angular and Ionic front ends, and the AI tooling that takes our team from a business request to sprint-ready tickets.</p>
        <dl><dt>Now</dt><dd>Full stack engineer, Excellis Interactive</dd><dt>Before</dt><dd>Software engineer intern, Suitable</dd><dt>Side quests</dt><dd>Movie Club Video and Brainrot Brawl</dd></dl>
      </div>
      <div className="frame">
        <div className="cred"><small>Champion</small><b>2026 NECC Division II Nationals</b><span>Marvel Rivals · Temple Esports</span><Out href={site.necc}>See the bracket ↗</Out></div>
        <div className="cred"><small>Degree</small><b>Temple University</b><span>B.S. Information Science and Technology · 2026</span></div>
      </div>
    </>
  )
})

// The full resume, same wording as the PDF in /public. Update both together.
const RESUME = {
  education: {
    head: 'Temple University', where: 'Philadelphia, PA · GPA 3.5 / 4.0 · May 2026',
    lines: [
      ['', 'Bachelor of Science in Information Science & Technology'],
      ['Relevant coursework', 'Data Structures, Program Design and Abstraction, Component-Based Software Design, Database Management Systems, Computer Architecture, Operating Systems and Networking, Mathematical Concepts in Computing, Problem Solving and Programming in Python, Calculus I, Cybercrime.'],
      ['Activities', 'Founding Father, Phi Mu Delta Temple University chapter.'],
    ],
  },
  skills: [
    ['Programming languages', 'JavaScript, TypeScript, C#, Java, Python, SQL, Luau, HTML, CSS/SASS'],
    ['Additional technologies', 'React, Angular, Ionic, .NET, ASP.NET Core, EF Core, PostgreSQL, Docker, Redux, Node.js, Cypress, Jest, CircleCI, Postman, AWS, Git, Figma, REST APIs, Vercel, Claude Code, Cursor'],
    ['Certifications', 'Project Management (Harvard ManageMentor), Microsoft Technology Associate: Security Fundamentals, Cypress: Web Automation Testing, Modern React with Redux, JavaScript: Understanding the Weird Parts, SASS Workflow (Udemy)'],
  ],
  experience: [
    { head: 'Full Stack Engineer – Excellis Interactive', where: 'King of Prussia, PA · June 2025 – Present', bullets: [
      'Build and ship full-stack CRM applications end to end, turning BRDs and Figma or Vercel designs into .NET APIs and Angular front ends.',
      'Develop cross-platform web and mobile applications with Ionic and Angular on a .NET backend, covering data model and API design through to the responsive UI.',
      'Own ongoing support for 6 legacy codebases: triaging fix requests, debugging production issues, and delivering changes without disrupting live users.',
      'Helped build a suite of AI skills that draft BRDs, review them for gaps, and generate development tickets, cutting the time from business request to sprint-ready work.',
      'Work directly with stakeholders, designers, and developers through sprint planning, code reviews, and daily standups to keep delivery predictable and quality high.',
    ] },
    { head: 'Software Engineer Intern – Suitable.co', where: 'Philadelphia, PA · April 2023 – August 2024', bullets: [
      'Wrote comprehensive Cypress end-to-end and Jest unit tests across the platform, expanding coverage of critical user flows and catching regressions before release.',
      'Converted legacy Angular components into modern React components, modernizing the front-end codebase while preserving existing functionality.',
      'Configured and optimized CircleCI pipelines to streamline builds, including an automated system to rerun failed tests that reduced false failures and improved pipeline reliability.',
      'Built new REST APIs modeled on existing endpoints, using Postman to test requests, validate responses, and document behavior for the team.',
      'Implemented a scheduling system to automatically delete unused AWS resources, reducing monthly cloud spend.',
      'Partnered with senior developers in daily code reviews to design test cases and improve overall code quality.',
    ] },
  ],
  leadership: [
    { head: 'Head of Competitive Operations – Temple University Esports', where: 'Philadelphia, PA · Marvel Rivals Player', bullets: [
      'Directed competitive operations across multiple esports teams, managing game-specific team leads on recruitment, scheduling, and player development.',
      'Organized and hosted a collegiate LAN tournament in Center City Philadelphia, bringing together teams from multiple schools.',
      'Competed on the Marvel Rivals roster that won the 2026 NECC Division II National Championship.',
    ] },
  ],
  projects: [
    { head: 'Movie Club Video – Personal Project', where: 'movieclubvideo.netlify.app · Angular, ASP.NET Core, PostgreSQL', bullets: [
      'Built and deployed a full-stack site for my movie club: Angular front end, ASP.NET Core 10 API, EF Core, and PostgreSQL on Neon.',
      'Implemented cookie auth and role-based permissions with ASP.NET Core Identity, a server-side TMDB integration for 148 films, an admin panel, and 120+ xUnit integration tests running in GitHub Actions CI.',
    ] },
    { head: 'Brainrot Brawl – Personal Project', where: 'Published on Roblox · Luau, Roblox Studio', bullets: [
      'Built and published a multiplayer Roblox arena fighter with 15 fighters, six hazard maps, and AI bots in 46K+ lines of Luau.',
      'Wrote server-authoritative combat and a coin and Robux economy with daily missions and capsule rolls, persisted with DataStores.',
    ] },
    { head: 'ActiveStaysPlanned – Temple University', where: 'Philadelphia, PA · ASP.NET Core MVC, C#', bullets: [
      'Built an Expedia-style booking app with a working checkout, migrating it from Web Forms to ASP.NET Core MVC with a partner.',
    ] },
  ],
}
const Entry = ({ e }) => (
  <>
    <h4>{e.head} <em>{e.where}</em></h4>
    <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
  </>
)
const Labeled = ({ rows }) => rows.map(([label, text]) => <p key={text}>{label && <b>{label}: </b>}{text}</p>)

const Sheet = memo(function Sheet() {
  const r = RESUME
  return (
    <div className="sheet">
      <h2>{site.name}</h2>
      <p className="sub">{site.email} · {site.location} · <Out href={site.linkedin}>LinkedIn</Out></p>
      <h3>Education</h3>
      <h4>{r.education.head} <em>{r.education.where}</em></h4>
      <Labeled rows={r.education.lines} />
      <h3>Relevant skills</h3>
      <Labeled rows={r.skills} />
      <h3>Relevant experience</h3>
      {r.experience.map((e) => <Entry key={e.head} e={e} />)}
      <h3>Leadership</h3>
      {r.leadership.map((e) => <Entry key={e.head} e={e} />)}
      <h3>Projects</h3>
      {r.projects.map((e) => <Entry key={e.head} e={e} />)}
      <div className="sticky">Take a copy<a href={site.resumePdf} target="_blank" rel="noreferrer">Download PDF</a><a href={site.resumeDocx}>Download DOCX</a></div>
    </div>
  )
})

const Handset = memo(function Handset() {
  return (
    <div className="handset">
      <h2>Say hi</h2><p>{site.location}. Happy to talk about roles, projects, or movies.</p>
      <a href={`mailto:${site.email}`}><b>Email</b><span>{site.email}</span></a>
      <Out href={site.linkedin}><b>LinkedIn</b><span>antonio-fabrizio</span></Out>
      <Out href={site.github}><b>GitHub</b><span>Tonesman44</span></Out>
    </div>
  )
})

// A livelier stand-in for the Excellis work, which can't be shown: a small CRM drawn in CSS.
const Crm = () => (
  <div className="crm" role="img" aria-label="Illustration of a CRM dashboard">
    <aside><i /><i /><i /><i /></aside>
    <div className="crm-main">
      <div className="kpis"><div style={{ '--k': '#5b7cfa' }}><b>128</b><span>open deals</span></div><div style={{ '--k': '#17b8a6' }}><b>94%</b><span>on-time</span></div><div style={{ '--k': '#ff7a59' }}><b>6</b><span>apps live</span></div></div>
      <div className="lower">
        <div className="bars">{[38, 55, 46, 72, 60, 88, 70, 96].map((v, i) => <i key={i} style={{ '--v': `${v}%` }} />)}</div>
        <div className="deals"><div style={{ '--k': '#5b7cfa' }}>New lead<em>Mon</em></div><div style={{ '--k': '#17b8a6' }}>Proposal<em>Wed</em></div><div style={{ '--k': '#ff7a59' }}>Contract<em>Fri</em></div><div style={{ '--k': '#8f6bff' }}>Renewal<em>Q1</em></div></div>
      </div>
    </div>
  </div>
)

function Souvenir({ s }) {
  const style = { '--r': `${s.r || 0}deg` }
  if (s.kind === 'ticket') return <div className="ticket" style={style}><small>Admit one</small><b>Collegiate LAN</b><span>Center City Philadelphia<br />hosted by Temple Esports</span></div>
  if (s.kind === 'ribbon') return <Out className="ribbon" href={s.href}><i /><b>2026</b>NECC Division II<br />National Champions<span>See the bracket ↗</span></Out>
  const body = <><img src={s.img} alt="" /><figcaption>{s.cap}</figcaption></>
  return s.href
    ? <a className="pola" style={style} href={s.href} target="_blank" rel="noreferrer">{body}</a>
    : <figure className="pola" style={style}>{body}</figure>
}

// Pin board: job cards on top, souvenirs underneath.
const Board = memo(function Board() {
  return (
    <>
      <svg viewBox="0 0 1656 956" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 30 Q140 90 290 62 Q558 130 827 74 Q1095 130 1364 62 Q1520 90 1666 30" /></svg>
      {JOBS.map((j) => (
        <article className="job" key={j.company}>
          <div className="pic">{j.crm ? <Crm /> : <img src={j.photo} alt={j.alt} />}<span className="when">{j.dates}</span></div>
          <header><img src={j.logo} alt="" /><div><h3>{j.company}</h3><div className="role">{j.role}</div></div></header>
          <ul>{j.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          <div className="chips">
            {j.stack.map((s) => <span key={s}>{s}</span>)}
            {j.links?.map((l) => <Out key={l.href} href={l.href}>{l.label}</Out>)}
          </div>
        </article>
      ))}
      <div className="fun">{SOUVENIRS.map((s, i) => <Souvenir key={i} s={s} />)}</div>
    </>
  )
})

// Spine width and shade vary a little per book, but always the same way for the same skill.
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 997, 7)
function Book({ k, off, sel, pick }) {
  const i = SKILLS.indexOf(k), h = hash(k.name)
  const style = { '--c': `var(--g${k.group})`, '--bw': `${74 + h % 4 * 9}px`, '--bh': `${168 + k.level * 22}px`, filter: `brightness(${.9 + h % 5 * .045})` }
  if (off != null) style['--off'] = `${off}px`
  return (
    <button className={`book${sel === i ? ' sel' : ''}`} style={style} aria-label={`${k.name}, ${LEVEL[k.level]}`} aria-pressed={sel === i} onClick={() => pick(i)}>
      <b>{k.name}</b><span>{LEVEL[k.level]}</span>
    </button>
  )
}
function Shelves({ sel, pick }) {
  const group = (...g) => SKILLS.filter((k) => g.includes(k.group)).map((k) => <Book key={k.name} k={k} sel={sel} pick={pick} />)
  return (
    <>
      <div className="row"><em>Languages</em>{group(1)}
        <div className="decor">
          <div className="sprout"><i style={{ '--r': '-28deg' }} /><i style={{ '--r': '0deg' }} /><i style={{ '--r': '26deg' }} /></div>
          <Out className="trophy" href={site.necc}><i /><u /><s>NECC D2<br />Champions 2026</s></Out>
        </div>
      </div>
      <div className="row"><em>Frameworks</em>{group(2)}
        <div className="decor">
          <div className="stood"><img src={photos.gradFriends} alt="Graduation day at Temple" /></div>
          <img className="owl" src={photos.owlLogo} alt="Temple Esports owl" />
        </div>
      </div>
      <div className="row"><em>Testing · Cloud and tools · AI · How I work</em>{group(3, 4, 5)}
        <div className="pile">{SKILLS.filter((k) => k.group === 6).map((k, i) => <Book key={k.name} k={k} off={[14, 0, 22][i]} sel={sel} pick={pick} />)}</div>
      </div>
    </>
  )
}

export default function World({ at, go, theme, canvasRef, nextScene, skill, pickSkill, arrows }) {
  const here = { at, go }
  return (
    <>
      <Shell />

      <Place id="window" c="win" {...here} x={-700} y={-150} z={-2396} w={1000} h={900} onClick={at === 'window' ? nextScene : undefined}>
        <canvas ref={canvasRef} width="1000" height="900" aria-label="A view drawn entirely in text characters" />
      </Place>

      <Place id="about" c="about" {...here} x={560} y={-560} z={-2386} w={1200} h={400}><About theme={theme} /></Place>

      <Place id="projects" c="monitor" {...here} x={540} y={45} z={-2320} w={1100} h={640}><Monitor arrowsRef={arrows} /></Place>

      {/* Resume: a sheet of paper on the side table under the window */}
      <Place id="resume" c="paper" {...here} x={-700} y={556} z={-2085} w={400} h={518} rx={90} k={0.5}><Sheet /></Place>

      {/* Contact: the phone on the left of the desk, under the lamp */}
      <Place id="contact" c="phone" {...here} x={130} y={430} z={-1780} w={176} h={360} rx={90} rz={6} k={0.8}><Handset /></Place>

      <Place id="experience" c="pinboard" {...here} x={-1294} y={-110} z={-1250} w={1700} h={1000} ry={90}><Board /></Place>

      <Place id="skills" c="shelf" {...here} x={1220} y={-110} z={-1300} w={1400} h={1000} ry={-90}><Shelves sel={skill} pick={pickSkill} /></Place>

      <Tag id="window" go={go} x={-700} y={-700} z={-2360} />
      <Tag id="about" go={go} x={560} y={-806} z={-2360} />
      <Tag id="projects" go={go} x={540} y={398} z={-2280} />
      <Tag id="resume" go={go} x={-700} y={660} z={-1770} />
      <Tag id="contact" go={go} x={130} y={520} z={-1482} />
      <Tag id="experience" go={go} x={-1150} y={-690} z={-1250} ry={40} />
      <Tag id="skills" go={go} x={1100} y={-670} z={-1300} ry={-40} />
    </>
  )
}
