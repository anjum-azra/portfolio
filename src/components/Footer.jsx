import React from "react";
import { motion } from "framer-motion";
import { personalProfile } from "../data";
import StarParticles from "./StarParticles";

export default function Footer() {
  return (
    <>
      {/* 06 — CONNECT SECTION */}
      <section id="contact" className="py-24 px-6 md:px-12 bg-navy text-ivory border-t border-gold/30 relative overflow-hidden">
        <StarParticles />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-gold-bright/90 block mb-3">
              06 — Connect
            </span>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-6 uppercase">
              Get in Touch
            </h2>

            <p className="text-sm font-sans text-bluegray leading-relaxed mb-12 max-w-md">
              {personalProfile.availability}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-bright/70">Email</span>
                <a href={`mailto:${personalProfile.email}`} className="text-sm font-sans text-ivory hover:text-gold transition-colors break-all">
                  {personalProfile.email}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-bright/70">WhatsApp</span>
                <a href={personalProfile.whatsapp} target="_blank" rel="noreferrer" className="text-sm font-sans text-ivory hover:text-gold transition-colors">
                  {personalProfile.whatsappDisplay}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-bright/70">LinkedIn</span>
                <a href={personalProfile.linkedin} target="_blank" rel="noreferrer" className="text-sm font-sans text-ivory hover:text-gold transition-colors">
                  {personalProfile.linkedinHandle}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-bright/70">GitHub</span>
                <a href={personalProfile.github} target="_blank" rel="noreferrer" className="text-sm font-sans text-ivory hover:text-gold transition-colors">
                  {personalProfile.githubHandle}
                </a>
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-bright/70">Location</span>
                <span className="text-sm font-sans text-ivory">{personalProfile.location}</span>
              </div>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col w-full max-w-md md:ml-auto"
          >
            <form className="flex flex-col gap-8" action="https://formspree.io/f/xppanqla" method="POST">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-gold-bright/70" htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="bg-transparent border-b border-ivory/20 focus:border-gold outline-none py-2 text-sm font-sans text-ivory placeholder-ivory/40 transition-colors rounded-none"
                  placeholder="Your Name"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-gold-bright/70" htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="bg-transparent border-b border-ivory/20 focus:border-gold outline-none py-2 text-sm font-sans text-ivory placeholder-ivory/40 transition-colors rounded-none"
                  placeholder="you@example.com"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-gold-bright/70" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  className="bg-transparent border-b border-ivory/20 focus:border-gold outline-none py-2 text-sm font-sans text-ivory placeholder-ivory/40 transition-colors resize-none rounded-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center px-8 py-4 bg-ivory text-navy text-xs uppercase tracking-[0.2em] font-semibold hover:bg-gold hover:text-navy hover:shadow-glow-gold transition-colors w-full mt-4"
              >
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* FOOTER MINIMAL */}
      <footer className="py-12 px-6 md:px-12 bg-navy-base text-ivory border-t border-gold/20">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 flex flex-col items-start">
              <h3 className="text-xl font-serif mb-1">ANJUM AZRA</h3>
              <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-ivory/70">
                AI &amp; Data Science Developer
              </span>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gold-bright/70">Sections</span>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {[
                  { label: "About", href: "#about" },
                  { label: "Focus Areas", href: "#focus" },
                  { label: "Projects", href: "#projects" },
                  { label: "Experience", href: "#experience" },
                  { label: "Skills", href: "#skills" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-[11px] uppercase tracking-widest font-sans text-ivory/85 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gold-bright/70">Links</span>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <a href={`mailto:${personalProfile.email}`} className="text-[11px] uppercase tracking-widest font-sans text-ivory/85 hover:text-gold transition-colors">
                  Email
                </a>
                <a href={personalProfile.whatsapp} target="_blank" rel="noreferrer" className="text-[11px] uppercase tracking-widest font-sans text-ivory/85 hover:text-gold transition-colors">
                  WhatsApp
                </a>
                <a href={personalProfile.linkedin} target="_blank" rel="noreferrer" className="text-[11px] uppercase tracking-widest font-sans text-ivory/85 hover:text-gold transition-colors">
                  LinkedIn
                </a>
                <a href={personalProfile.github} target="_blank" rel="noreferrer" className="text-[11px] uppercase tracking-widest font-sans text-ivory/85 hover:text-gold transition-colors">
                  GitHub
                </a>
                <a href="/resume.pdf" target="_blank" rel="noreferrer" className="text-[11px] uppercase tracking-widest font-sans text-ivory/85 hover:text-gold transition-colors">
                  Resume
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-ivory/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] font-mono text-ivory/60 uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} {personalProfile.name}. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>Portfolio v2.0</span>
              <span>&middot;</span>
              <span>{personalProfile.location}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
