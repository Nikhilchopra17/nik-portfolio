import { motion, useMotionValue, useSpring } from 'framer-motion'

// A card that leans toward the mouse
export default function TiltCard({ children, className }) {
  const rotateX = useSpring(useMotionValue(0))
  const rotateY = useSpring(useMotionValue(0))

  function handleMove(e) {
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5 // -0.5 to 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    rotateX.set(y * -10)
    rotateY.set(x * 10)
  }

  function reset() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  )
}
