import React from "react";
import { motion } from "framer-motion";
import LuxuryParticles from "./LuxuryParticles";
import SpotlightCard from "./SpotlightCard";

const focusItems = [
  {
    num: "01",
    title: "Build scalable web apps",
    desc: "Design and ship responsive full-stack applications with clean UI, strong performance, and intuitive user experience using React and Django."
  },
  {
    num: "02",
    title: "Develop backend APIs",
    desc: "Architect reliable REST APIs and backend services with FastAPI, Django, and structured SQL/NoSQL databases for production workflows."
  },
  {
    num: "03",
    title: "Build AI-powered solutions",
    desc: "Develop machine learning models, Hybrid RAG pipelines, and intelligent AI agents that turn complex data into practical, production-ready features."
  },
  {
    num: "04",
    title: "Turn data into insights",
    desc: "Build statistical models, exploratory workflows, and interactive Tableau and Power BI dashboards that support faster decisions and measurable outcomes."
  }
];

export default function FocusAreas() {
  return (
    <section id="focus" className="py-24 md:py-32 px-6 md:px-12 bg-bg relative overflow-hidden">
      <LuxuryParticles colors={["bg-navy shadow-none", "bg-java shadow-none", "bg-sceptre shadow-none"]} />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16 pb-8 border-b border-navy/20"
        >
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-sceptre block mb-3">
            02 — Focus Areas
          </span>
          <h2 className="text-5xl md:text-8xl font-serif font-normal text-navy tracking-tight uppercase mb-6">
            What I Do
          </h2>
          <p className="text-sm md:text-base font-sans text-muted max-w-2xl leading-relaxed">
            My work spans full-stack development, machine learning, and building intelligent, data-driven products.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {focusItems.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: idx * 0.1 }}
            >
              <SpotlightCard
                spotlightColor="rgba(212,175,55,0.10)"
                className="flex flex-col h-full group p-8 border border-navy/10 bg-surface/40 hover:border-gold/40 hover:bg-surface hover:-translate-y-1 hover:shadow-glow-gold transition-all duration-300 rounded-lg"
              >
                <div className="flex items-center gap-4 mb-5">
                  <span className="text-xs font-mono font-medium text-muted group-hover:text-sceptre transition-colors">
                    {item.num}
                  </span>
                  <div className="h-[1px] bg-navy/20 flex-grow group-hover:bg-sceptre/30 transition-colors" />
                </div>
                <h3 className="text-2xl font-serif text-navy mb-3 group-hover:text-sceptre transition-colors">
                  &mdash; {item.title}
                </h3>
                <p className="text-sm font-sans text-muted leading-relaxed">
                  {item.desc}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
