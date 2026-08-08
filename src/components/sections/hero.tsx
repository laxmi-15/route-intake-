"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { HeroGraph } from "@/components/sections/hero-graph";
import { HeroParticles } from "@/components/sections/hero-particles";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pt-28"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-mesh" />
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1200px] -translate-x-1/2 opacity-40 blur-[120px]"
        style={{
          background:
            "conic-gradient(from 180deg, #2563EB, #38BDF8, transparent, #2563EB)",
        }}
      />
      <div className="grid-fade-mask pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <HeroParticles />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <motion.div
          variants={item}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[12.5px] font-medium text-muted"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-light" />
          </span>
          Now routing intake for 200+ firms
        </motion.div>

        <motion.h1
          variants={item}
          className="text-balance text-[44px] font-semibold leading-[1.05] tracking-tightest text-white sm:text-6xl lg:text-[76px]"
        >
          Every legal inquiry reaches{" "}
          <span className="text-gradient">the right attorney.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-2xl text-balance text-[17px] leading-relaxed text-muted sm:text-lg"
        >
          AI-powered client intake, qualification and intelligent routing for
          modern law firms. Route understands every inquiry, checks for
          conflicts, and books the right attorney — before your team ever
          sees it.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton
            as="a"
            href="#book-demo"
            className="group rounded-full bg-white px-7 py-3.5 text-[14.5px] font-semibold text-background transition-colors duration-300 hover:bg-white/90"
          >
            Book a demo
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton
            as="a"
            href="#workflow"
            className="group rounded-full border border-white/12 bg-white/[0.02] px-7 py-3.5 text-[14.5px] font-semibold text-white transition-colors duration-300 hover:bg-white/[0.06]"
          >
            <PlayCircle className="h-4 w-4 text-accent-light" />
            Watch AI workflow
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Floating workflow graph */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-16 w-full px-6 sm:mt-20"
      >
        <HeroGraph />
      </motion.div>

      {/* Bottom fade into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
