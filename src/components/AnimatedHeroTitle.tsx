import { motion } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.15,
      staggerChildren: 0.08,
    },
  },
}

const letterVariants = {
  hidden: { opacity: 0, y: 24, rotate: -8, scale: 0.7 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      damping: 12,
      stiffness: 180,
    },
  },
}

const LETTERS = [
  { letter: "s", width: 334 },
  { letter: "u", width: 398 },
  { letter: "m", width: 479 },
  { letter: "i", width: 133 },
  { letter: "t", width: 386 },
]

export default function AnimatedHeroTitle() {
  return (
    <motion.h1
      className="hero-title"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      aria-label="Sumit"
    >
      {LETTERS.map(({ letter, width }) => (
        <motion.img
          key={letter}
          src={`/images/art/title-${letter}.webp`}
          alt=""
          width={width}
          height={465}
          className="hero-title__letter"
          variants={letterVariants}
          whileHover={{ y: -8, rotate: -4 }}
        />
      ))}
    </motion.h1>
  )
}
