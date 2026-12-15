import React from "react";
import { motion } from "framer-motion";
import { personalProfile } from "../data";

import LuxuryParticles from "./LuxuryParticles";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-surface relative overflow-hidden">
      <LuxuryParticles colors={["bg-navy shadow-none", "bg-java shadow-none", "bg-sceptre shadow-none"]} />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24 pb-8 border-b border-navy/20"
        >
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-sceptre block mb-3">
            01 — About
          </span>
          <h2 className="text-5xl md:text-8xl font-serif font-normal text-navy tracking-tight uppercase">
            About Me
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-5 flex flex-col gap-8">
            <p className="text-sm font-sans text-muted leading-relaxed">
              Based in <span className="text-navy font-medium">{personalProfile.location}</span>.<br/>
              {personalProfile.availability}
            </p>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted block mb-3">
                Focus Areas
              </span>
              <div className="flex flex-wrap gap-2.5">
                {personalProfile.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="text-xs font-mono text-navy bg-bg border border-navy/20 px-3.5 py-1.5 rounded-full tracking-wide"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted block mb-3">
                Interests
              </span>
              <div className="flex flex-wrap gap-2">
                {personalProfile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-[11px] font-mono text-cerulean bg-cerulean/10 border border-cerulean/30 px-3 py-1 rounded-full tracking-wide"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-6"
            >
              <div className="relative">
                <span className="absolute -left-6 -top-4 md:-left-10 md:-top-8 text-6xl md:text-9xl text-gold/30 font-serif leading-none select-none">
                  "
                </span>
                <p className="relative z-10 text-2xl md:text-4xl font-serif text-navy leading-[1.35] max-w-4xl">
                  {personalProfile.aboutParagraphs[0]}
                </p>
              </div>

              {personalProfile.aboutParagraphs.slice(1).map((para, i) => (
                <p key={i} className="text-base md:text-lg font-sans text-muted leading-relaxed max-w-3xl">
                  {para}
                </p>
              ))}

              <div className="pt-4">
                <a
                  href={personalProfile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-navy hover:text-sceptre border-b border-navy/40 hover:border-sceptre pb-1.5 transition-colors"
                >
                  View LinkedIn Profile &rarr;
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
