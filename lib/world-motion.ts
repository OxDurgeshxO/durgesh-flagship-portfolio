/** Who sees the moving 3D scene, and the messages it sends to the rest of the home page. */

const PLAY_KEY = 'portfolio_play_3d'
export const PLAY_EVENT = 'world-play-change'
/** detail: boolean. Frames are being drawn. */
export const RUNNING_EVENT = 'world-running'
/** detail: number. Index of the project facing the camera, -1 for none. */
export const ACTIVE_EVENT = 'world-active'

/** The visitor's computer asks for less motion. The scene still plays (owner's choice), so the hero gives them a stop button. */
export const systemWantsStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** This site's own accessibility setting always wins. */
export const siteWantsStill = () => document.documentElement.classList.contains('a11y-reduced-motion')

const choice = () => { try { return localStorage.getItem(PLAY_KEY) } catch { return null } }
export const hasChosenPlay = () => choice() === '1'
export const hasChosenStop = () => choice() === '0'

export function choosePlay(play: boolean) {
  try { localStorage.setItem(PLAY_KEY, play ? '1' : '0') } catch { /* storage blocked: the scene keeps playing; the accessibility panel can still stop it */ }
  window.dispatchEvent(new CustomEvent(PLAY_EVENT))
}

export const wantsMotion = () => !siteWantsStill() && !hasChosenStop()
