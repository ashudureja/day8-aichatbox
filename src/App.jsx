import React, { useState } from "react";
import {
  ArrowUpRight,
  Paperclip,
  ChevronDown,
  ArrowUp,
  Menu,
  X,
} from "lucide-react";
import H1 from "./H1";
import { motion } from "motion/react";
import { TextAnimate } from "./TextAnimate";

const NeurixLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const para =
    "Neurix helps teams turn scattered data into confident decisions using adaptive AI workflows built for speed, clarity, and scale.";

  const heading = "AI That Thinks With You, Not For You";
  const words = heading.split(" ");

  const paraWord = para.split(" ");

  return (
    <div className="h-screen  bg-[#f6f6f4] font-sans text-slate-900 overflow-x-hidden selection:bg-purple-200 selection:text-purple-900">
      <div className="absolute inset-0">
        <img className="w-full h-full" src="./bg1.png"></img>
      </div>
      <nav className="fixed top-0 w-full z-50 bg-white shadow-sm backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          <div className="flex-shrink-0">
            <span className="text-xl font-bold tracking-widest text-black font-[heading]">
              NEURIX
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex  ml-15 items-center space-x-8">
            {["Home", "Features", "Resources", "Pricing"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[16px] font-medium font-[f2] tracking-wide text-black/60 hover:text-black transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

        
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-sm font-[f2] tracking-wider text-black hover:opacity-70 transition-opacity uppercase ">
              Log in
            </button>
            <button className="group shadow-brand uppercase font-[f2] tracking-wider flex items-center gap-1 bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium  transition-all">
              Start Free
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-[#f6f6f4] border-b border-black/5 p-6 flex flex-col space-y-4">
            {["Home", "Features", "Resources", "Pricing"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-lg font-medium text-black/80"
              >
                {item}
              </a>
            ))}
            <div className="pt-4 flex flex-col space-y-3">
              <button className="w-full text-center py-2 font-medium">
                Log in
              </button>
              <button className="w-full bg-black text-white py-3 rounded-full font-medium">
                Start Free
              </button>
            </div>
          </div>
        )}
      </nav>

      <main className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center max-w-7xl mx-auto">
       
        <motion.div
          initial={{ opacity: 0, y: 35, filter: "blur(20px)" }}
          animate={{
            opacity: 1,

            y: 0,
            filter: "blur(0px)",
            transition: {
              duration: 0.3,
              ease: [0.25, 0.4, 0.25, 1],
            },
          }}
          className="inline-flex items-center bg-orange-100 shadow-small2 rounded-full p-1 pr-4  mb-8 animate-fade-in-up"
        >
          <span className="bg-orange-500 font-[f2] tracking-wide text-[10px] font-bold px-3 py-1 rounded-full  mr-3">
            UPDATE
          </span>
          <span className="text-xs font-medium text-black font-[f2] tracking-wide">
            CUSTOMIZABLE AI LOGIC
          </span>
        </motion.div>

       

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

        <div className=" max-w-lg  relative z-10 font-[para] mx-auto text-base md:text-lg text-black/60 leading-relaxed mb-12 flex flex-wrap justify-center gap-x-1">
          {paraWord.map((word, index) => (
            <motion.span
              initial={{ opacity: 0, y: 5, filter: "blur(20px)" }}
              animate={{
                opacity: 1,
                rotate: 0,
                y: 0,
                filter: "blur(0px)",
                transition: {
                  delay: index * 0.05,
                  duration: 0.3,
                  ease: [0.25, 0.4, 0.25, 1],
                },
              }}
              viewport={{ once: true }}
              key={index}
            >
              {word}
            </motion.span>
          ))}
        </div>

        <div className="relative w-full max-w-3xl group">
         
          <div className="absolute inset-0 bg-linear-to-r from-orange-300 via-yellow-300 to-amber-300 rounded-3xl blur-[20px] "></div>

         
          <motion.div
            initial={{ y: 25 }}
            animate={{
              y: 0,
              filter: "blur(0px)",
              transition: {
                duration: 0.6,
                ease: [0.25, 0.4, 0.25, 1],
              },
            }}
            className="relative bg-[#2b2b2b] rounded-[15px] h-40 md:h-44 p-4 flex flex-col justify-between overflow-hidden"
          >
            {/* Text Area Input */}
            <textarea
              className="w-full bg-transparent placeholder:font-[para] placeholder:text-shadow-lg text-white/90 placeholder:text-white/40 text-lg resize-none outline-none font-light h-full"
              placeholder="Ask Neurix anything..."
              autoFocus
            />

           
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center space-x-2">
               
                <button className="flex  font-[f2] tracking-wide uppercase items-center space-x-2 bg-white/5 hover:bg-white/10 text-white/60 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border border-white/5">
                  <Paperclip className="w-3.5 h-3.5" />
                  <span>Attach</span>
                </button>

                
                <button className="flex font-[f2] tracking-wide uppercase items-center space-x-2 bg-white/5 hover:bg-white/10 text-white/60 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border border-white/5">
                  <span>Select style</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>

             
              <button className="h-8 w-8 bg-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-white/10">
                <ArrowUp className="w-4 h-4 text-black" />
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default NeurixLanding;
