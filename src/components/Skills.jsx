import React from "react";
import { motion } from "framer-motion";
import LuxuryParticles from "./LuxuryParticles";
import { getTechIcon } from "../utils/techLogos";

const techStack = [
  {
    category: "Languages",
    items: ["Python", "Java", "C", "SQL", "JavaScript"]
  },
  {
    category: "Frontend",
    items: ["React", "HTML5", "CSS3"]
  },
  {
    category: "Backend",
    items: ["Django", "FastAPI", "Flask", "REST APIs"]
  },
  {
    category: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Microsoft SQL Server", "SQLite"]
  },
  {
    category: "AI & Data Science",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "LLMs",
      "NLP",
      "Computer Vision",
      "AI Agents",
      "Hybrid RAG",
      "TensorFlow",
      "PyTorch",
      "Scikit-Learn",
      "NumPy",
      "Pandas",
      "Statistics",
      "EDA",
      "Power BI",
      "Tableau"
    ]
  },
  {
    category: "Cloud & Tools",
    items: ["Microsoft Azure", "Git", "GitHub", "Docker", "Playwright", "Streamlit"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 bg-surface relative overflow-hidden">
      <LuxuryParticles colors={["bg-navy shadow-none", "bg-java shadow-none", "bg-sceptre shadow-none"]} />
      <div className="max-w-7xl mx-auto relative z-10">

        {/* 05 — SKILLS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20 pb-8 border-b border-navy/20"
        >
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-sceptre block mb-3">
            05 — Skills
          </span>
          <h2 className="text-5xl md:text-8xl font-serif font-normal text-navy tracking-tight uppercase mb-6">
            Skills
          </h2>
          <p className="text-sm md:text-base font-sans text-muted max-w-2xl leading-relaxed">
            Technologies I use across full-stack development, machine learning, and product building.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12 md:gap-16">
          {techStack.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: idx * 0.08 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 border-b border-navy/10 pb-8 last:border-0 group"
            >
              <div className="md:col-span-1">
                <h3 className="text-xs tracking-widest uppercase font-mono text-muted group-hover:text-sceptre transition-colors">
                  {category.category}
                </h3>
              </div>
              <div className="md:col-span-3 flex flex-wrap gap-x-4 gap-y-3 md:gap-x-5 md:gap-y-4">
                {category.items.map((tech, i) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 text-[10px] md:text-[11px] font-mono text-cerulean bg-cerulean/10 border border-cerulean/30 px-4 py-2 rounded-full uppercase tracking-wider hover:bg-cerulean hover:text-ivory hover:border-cerulean hover:shadow-glow-cerulean transition-colors duration-300 cursor-default animate-float"
                    style={{ animationDelay: `${(idx * 0.2) + (i * 0.1)}s` }}
                  >
                    {getTechIcon(tech)}
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
