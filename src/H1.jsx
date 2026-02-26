
import React from 'react'
import {motion} from 'motion/react'

const H1 = ({text}) => {
    const words=text.split(" ")
  return (
   <motion.div className="flex max-w-sm  flex-col items-center justify-center flex-wrap sm:flex-row gap-x-2 text-center">
          {words.map((word, index) => (
            <motion.span
              key={index}
              initial={{
                opacity: 0,
                y: 20,
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,

                y: 0,
                filter: "blur(0px)",
              
                transition: {
                  delay: index * 0.05,
                  duration: 0.8,
                  ease: [0.25, 0.4, 0.25, 1],
                },
              }}
               viewport={{ once: true }}
              className=" font-[f2]  text-4xl md:text-[56px] leading-10 font-bold text-black tracking-tight  mb-6"
            >
              {word}
            </motion.span>
          ))}
        </motion.div>
  )
}

export default H1