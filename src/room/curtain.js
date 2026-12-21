// The intro is plain HTML in index.html (a pair of closed doors), so it covers the page until the
// room is drawn. Opening them is one class; the camera walks in through them at the same time.
export function liftCurtain() {
  const el = document.getElementById('curtain')
  if (!el) return
  const lift = () => {
    el.classList.add('curtain--go')
    setTimeout(() => el.remove(), 1700)
  }
  // Two frames so the room is painted under the curtain first; the timer covers a background tab.
  requestAnimationFrame(() => requestAnimationFrame(lift))
  setTimeout(lift, 400)
}
