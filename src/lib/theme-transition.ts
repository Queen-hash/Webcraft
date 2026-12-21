export type ThemeTransitionOrigin =
  | HTMLElement
  | { x: number; y: number }
  | null
  | undefined

type ViewTransitionLike = {
  ready: Promise<void>
  finished: Promise<void>
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike
}

const REVEAL_DURATION_MS = 760
const REVEAL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)"

let transitionSequence = 0

function resolveOrigin(origin: ThemeTransitionOrigin) {
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight

  if (origin && "getBoundingClientRect" in origin) {
    const rect = origin.getBoundingClientRect()
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      viewportWidth,
      viewportHeight,
    }
  }

  if (origin && "x" in origin) {
    return { x: origin.x, y: origin.y, viewportWidth, viewportHeight }
  }

  return { x: viewportWidth / 2, y: 0, viewportWidth, viewportHeight }
}

/**
 * Mengganti tema dengan reveal lingkaran dari tombol pemicu. Browser tanpa
 * View Transitions atau pengguna reduced motion langsung mendapat tema baru
 * tanpa animasi.
 */
export function runThemeTransition(origin: ThemeTransitionOrigin, commit: () => void) {
  const root = document.documentElement
  const doc = document as ViewTransitionDocument
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (reducedMotion || typeof doc.startViewTransition !== "function") {
    commit()
    return
  }

  const { x, y, viewportWidth, viewportHeight } = resolveOrigin(origin)
  const radius = Math.hypot(
    Math.max(x, viewportWidth - x),
    Math.max(y, viewportHeight - y)
  )
  const id = String(++transitionSequence)
  root.dataset.themeTransition = id

  const transition = doc.startViewTransition(() => {
    commit()
  })

  const cleanup = () => {
    if (root.dataset.themeTransition === id) {
      delete root.dataset.themeTransition
    }
  }

  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: REVEAL_DURATION_MS,
          easing: REVEAL_EASING,
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        } as KeyframeAnimationOptions & { pseudoElement: string }
      )
    })
    .catch(cleanup)

  transition.finished.then(cleanup, cleanup)
}
