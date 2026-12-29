import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { art } from "../config/art"

type LaunchRocketProps = {
  onLaunch: () => void
}

const PUFFS = [
  { x: -10, delay: 0 },
  { x: 0, delay: 0.05 },
  { x: 10, delay: 0.1 },
]

export default function LaunchRocket({ onLaunch }: LaunchRocketProps) {
  const [blasting, setBlasting] = useState(false)

  const handleClick = () => {
    if (blasting) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion) {
      onLaunch()
      return
    }

    setBlasting(true)
    window.setTimeout(() => {
      onLaunch()
      window.setTimeout(() => setBlasting(false), 450)
    }, 520)
  }

  return (
    <div className="launch-rocket-wrap">
      <button
        type="button"
        className="launch-rocket"
        onClick={handleClick}
        aria-label="Launch to all projects"
        disabled={blasting}
      >
        <AnimatePresence>
          {blasting &&
            PUFFS.map((puff, i) => (
              <motion.span
                key={i}
                className="launch-rocket__puff"
                initial={{ opacity: 0.9, scale: 0.4, y: 0, x: puff.x }}
                animate={{ opacity: 0, scale: 1.6, y: 28, x: puff.x }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, delay: puff.delay, ease: "easeOut" }}
              />
            ))}
        </AnimatePresence>

        <motion.span
          className="launch-rocket__body"
          animate={
            blasting
              ? { y: -96, opacity: 0, scale: 1.35, rotate: -8 }
              : { y: 0, opacity: 1, scale: 1, rotate: 0 }
          }
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={art.rocket} alt="" className="launch-rocket__icon" width={256} height={256} />
        </motion.span>
      </button>
      <span className="launch-rocket__hint">All projects</span>
    </div>
  )
}
