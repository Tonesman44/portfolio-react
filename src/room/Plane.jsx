import { SPOTS } from './content.js'

const px = (n) => `${n}px`
const deg = (n) => `${n}deg`

/* One flat rectangle placed in the room. x/y/z is its center (y points down, the floor is at 850),
   w/h its size, and rx/ry/rz turn it: rx 90 lays it flat, ry 90 puts it on a side wall.
   k draws it at 1/k resolution to save memory (see .p3 in room.css). */
export function Plane({ as: Tag = 'div', c = '', x = 0, y = 0, z = 0, w, h, rx, ry, rz, k, children, ...rest }) {
  const style = { '--x': px(x), '--y': px(y), '--z': px(z), '--w': px(w), '--h': px(h) }
  if (rx) style['--rx'] = deg(rx)
  if (ry) style['--ry'] = deg(ry)
  if (rz) style['--rz'] = deg(rz)
  if (k) style['--k'] = k
  return <Tag className={`p3 ${c}`} style={style} {...rest}>{children}</Tag>
}

// Two crossed cards read as a solid object from any side (lamp, table legs).
export function Cross({ c = '', ...box }) {
  return (
    <>
      <Plane c={`${c} two`} {...box} />
      <Plane c={`${c} two`} {...box} ry={90} />
    </>
  )
}

/* Something you can walk over to. Until you are there, an invisible button covers it, so the
   first click travels and only later clicks reach what is inside. */
export function Place({ id, c = '', at, go, children, ...box }) {
  const here = at === id
  return (
    <Plane as="section" c={`place ${c}${here ? ' is-here' : ''}`} data-spot={id} aria-label={SPOTS[id].label} {...box}>
      {!here && <button className="hit" aria-label={`Go to ${SPOTS[id].label}`} onClick={(e) => { e.stopPropagation(); go(id) }} />}
      {children}
    </Plane>
  )
}

// Floating label, shown in the room view only.
export function Tag({ id, go, ...box }) {
  const label = SPOTS[id].label
  return (
    <Plane as="button" c="tag" w={86 + label.length * 19} h={60} onClick={(e) => { e.stopPropagation(); go(id) }} {...box}>
      <i />{label}
    </Plane>
  )
}

export function Out({ href, className, children }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
}
