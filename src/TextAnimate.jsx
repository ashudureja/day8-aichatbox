

import { memo } from "react"
import { AnimatePresence, motion } from "motion/react"

const containerVariants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      delayChildren: 0,
      staggerChildren: 0.03,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      y: { duration: 0.1 },
      opacity: { duration: 0.1 },
      filter: { duration: 0.2 },
    },
  },
  exit: {
    opacity: 0,
    filter: "blur(10px)",
    y: 20,
    transition: {
      y: { duration: 0.3 },
      opacity: { duration: 0.4 },
      filter: { duration: 0.3 },
    },
  },
}

const TextAnimateBase = ({
  children,
  delay = 0,
  className = "",
  segmentClassName = "",
  startOnView = true,
  once = false,
  ...props
}) => {
  const characters = children.split("")

  const finalContainerVariants = {
    ...containerVariants,
    show: {
      ...containerVariants.show,
      transition: {
        delayChildren: delay,
        staggerChildren: 0.03,
      },
    },
  }

  return (
    <AnimatePresence mode="popLayout">
      <motion.p
        variants={finalContainerVariants}
        initial="hidden"
        whileInView={startOnView ? "show" : undefined}
        animate={startOnView ? undefined : "show"}
        exit="exit"
        className={`whitespace-pre-wrap ${className}`}
        viewport={{ once }}
        aria-label={children}
        {...props}
      >
        <span className="sr-only">{children}</span>
        {characters.map((char, i) => (
          <motion.span
            key={`char-${i}`}
            variants={itemVariants}
            className={`inline-block whitespace-pre ${segmentClassName}`}
            aria-hidden={true}
          >
            {char}
          </motion.span>
        ))}
      </motion.p>
    </AnimatePresence>
  )
}

export const TextAnimate = memo(TextAnimateBase)

