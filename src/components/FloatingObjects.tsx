import { motion, type Variants } from "framer-motion"
import { art } from "../config/art"

const HERO_OBJECTS = [
  { src: art.floatCode, className: "floating-object floating-object--code", delay: 0 },
  { src: art.floatMoon, className: "floating-object floating-object--moon", delay: 0.35 },
]

const floatVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.8 },
  visible: (delay: number) => ({
    opacity: 1,
    y: [0, -18, 0],
    x: [0, 8, 0],
    rotate: [0, 6, -4, 0],
    scale: [0.95, 1.08, 0.98],
    transition: {
      delay,
      duration: 4.5,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
      opacity: { delay, duration: 0.5 }, // fade in once, not on every loop
    },
  }),
}

export default function FloatingObjects() {
  return (
    <div className="floating-objects" aria-hidden="true">
      {HERO_OBJECTS.map((object) => (
        <motion.img
          key={object.src}
          src={object.src}
          alt=""
          custom={object.delay}
          initial="hidden"
          animate="visible"
          variants={floatVariants}
          className={object.className}
        />
      ))}
    </div>
  )
}
