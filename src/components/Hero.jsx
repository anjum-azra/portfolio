import React from "react";
import { motion } from "framer-motion";
import { PROFILE_SRC, personalProfile } from "../data";
import LuxuryParticles from "./LuxuryParticles";
import StarParticles from "./StarParticles";

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 md:px-12 flex flex-col justify-center overflow-hidden bg-gradient-to-br from-navy-mid to-navy-base">
      <LuxuryParticles colors={["bg-gold shadow-glow-gold"]} />
      <StarParticles />
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-start"
      >
        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center justify-between pt-12 lg:pt-0 z-20 w-full gap-12">
          
          <div className="flex flex-col flex-1 max-w-4xl">
            <motion.div variants={item}>
              <span className="text-xs tracking-[0.28em] uppercase font-mono text-gold-bright/90 block mb-4">
                {personalProfile.name}
              </span>
              <span className="text-4xl sm:text-5xl lg:text-[72px] leading-[1.08] font-serif font-bold text-ivory tracking-tight block mb-2 shimmer-text">
                Hey, I'm Anjum Azra,
              </span>
            </motion.div>
            <motion.h1
              variants={item}
              className="text-3xl sm:text-4xl lg:text-[54px] leading-[1.15] font-serif font-semibold tracking-tight mb-8 text-gold-bright"
            >
              AI &amp; Data Science Developer
            </motion.h1>

            <motion.div variants={item} className="max-w-2xl">
              <h2 className="text-xl md:text-3xl font-serif text-ivory leading-snug mb-6">
                I build <i className="italic text-gold-bright">intelligent</i> AI systems and data-driven products that help teams make <i className="italic text-gold-bright">faster, smarter</i> decisions.
              </h2>
              
              <p className="text-sm md:text-base font-sans text-bluegray leading-relaxed mb-10 max-w-lg">
                Working across Machine Learning, Hybrid RAG, Generative AI, Data Analytics, and Full-Stack Engineering — turning complex data into reliable, production-ready workflows.
              </p>

              <div className="flex flex-wrap items-center gap-8 md:gap-10 mt-4">
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-4 text-xs tracking-widest uppercase font-semibold text-ivory hover:text-gold hover:drop-shadow-glow-gold transition-all group"
                  >
                    <span>Explore Work</span>
                    <span className="w-8 h-[1px] bg-ivory group-hover:bg-gold group-hover:w-16 transition-all duration-300" />
                  </a>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-4 text-xs tracking-widest uppercase font-semibold text-ivory hover:text-gold hover:drop-shadow-glow-gold transition-all group"
                  >
                    <span>View Resume</span>
                    <span className="w-8 h-[1px] bg-ivory group-hover:bg-gold group-hover:w-16 transition-all duration-300" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  <a href={personalProfile.linkedin} target="_blank" rel="noreferrer" className="text-[10px] tracking-widest uppercase font-mono text-ivory/90 hover:text-gold hover:drop-shadow-glow-gold transition-all border-b border-ivory/30 hover:border-gold pb-0.5">
                    {personalProfile.linkedinHandle}
                  </a>
                  <a href={personalProfile.github} target="_blank" rel="noreferrer" className="text-[10px] tracking-widest uppercase font-mono text-ivory/90 hover:text-gold hover:drop-shadow-glow-gold transition-all border-b border-ivory/30 hover:border-gold pb-0.5">
                    GitHub/{personalProfile.githubHandle}
                  </a>
                  <a href={`mailto:${personalProfile.email}`} className="text-[10px] tracking-widest uppercase font-mono text-ivory/90 hover:text-gold hover:drop-shadow-glow-gold transition-all border-b border-ivory/30 hover:border-gold pb-0.5">
                    {personalProfile.email}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div variants={item} className="w-full lg:w-auto flex justify-center lg:justify-end mt-12 lg:mt-0">
            <img 
              src={PROFILE_SRC} 
              alt="Anjum Azra" 
              className="w-56 h-56 md:w-72 md:h-72 lg:w-[450px] lg:h-[450px] rounded-full object-cover border-4 border-gold shadow-glow-gold hover:scale-[1.03] hover:-translate-y-2 hover:border-ivory hover:shadow-glow-cerulean transition-all duration-700 cursor-pointer"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Info Strip (Introduction/Stats) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="w-full max-w-7xl mx-auto mt-24 border-t border-b border-navy-mid/50 py-8 grid grid-cols-2 md:grid-cols-4 gap-8 z-10"
      >
        <div className="flex flex-col">
          <span className="text-4xl font-serif text-ivory mb-2">4+</span>
          <span className="text-[10px] tracking-widest uppercase font-sans text-bluegray">Major Projects</span>
        </div>
        <div className="flex flex-col">
          <span className="text-4xl font-serif text-ivory mb-2">AI + Data</span>
          <span className="text-[10px] tracking-widest uppercase font-sans text-bluegray">Core Focus</span>
        </div>
        <div className="flex flex-col">
          <span className="text-4xl font-serif text-ivory mb-2">3+</span>
          <span className="text-[10px] tracking-widest uppercase font-sans text-bluegray">Internships</span>
        </div>
        <div className="flex flex-col">
          <span className="text-4xl font-serif text-ivory mb-2">12+</span>
          <span className="text-[10px] tracking-widest uppercase font-sans text-bluegray">Certifications</span>
        </div>
      </motion.div>
    </section>
  );
}
