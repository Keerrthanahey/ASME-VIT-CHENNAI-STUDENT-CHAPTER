"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";
import { ParticleCanvas } from "@/components/effects/particle-canvas";
import { FloatingGears } from "@/components/effects/animated-gear";
import { HeroScene } from "@/components/effects/hero-scene";

const titleWords = ["Engineering", "Excellence", "Through", "Innovation"];

export function HeroSection() {
  return (
    <section className="asme-hero relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-70" aria-hidden="true" />
      <div className="absolute inset-0 mesh-gradient" aria-hidden="true" />
      <div className="asme-hero-vignette absolute inset-0" aria-hidden="true" />
      <div className="noise-overlay absolute inset-0" aria-hidden="true" />
      <ParticleCanvas className="opacity-40" particleCount={42} />
      <FloatingGears />

      <div className="pointer-events-none absolute right-[-7rem] top-[48%] h-[390px] w-[390px] -translate-y-1/2 opacity-45 sm:right-[-4rem] sm:h-[520px] sm:w-[520px] sm:opacity-60 lg:right-[1%] lg:h-[620px] lg:w-[620px] lg:opacity-100">
        <HeroScene />
      </div>

      <div className="container-custom relative z-10 pt-28 pb-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-slate-950/50 px-4 py-2 backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4 text-asme-cyan" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-asme-cyan sm:text-sm">
              ASME VIT Chennai Student Chapter
            </span>
          </motion.div>

          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[6.5rem]">
            {titleWords.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 48, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, delay: 0.12 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mr-[0.2em] inline-block"
              >
                <span className={i === 0 || i === 3 ? "gradient-text" : "text-foreground"}>{word}</span>
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl"
          >
            {SITE_CONFIG.tagline}. Join India&apos;s most active mechanical engineering student chapter and unlock your potential.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link href="/login">
              <Button variant="glow" size="lg" className="group">
                Join ASME <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/events">
              <Button variant="secondary" size="lg" className="group border-white/15 bg-white/5 backdrop-blur-xl">
                Explore Events <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="mt-14 flex items-center gap-6 sm:gap-9"
          >
            {[["450+", "Active Members"], ["85+", "Events Hosted"], ["12", "Years Strong"]].map(([value, label], i) => (
              <div key={label} className="relative">
                {i > 0 && <span className="absolute -left-4 top-1 h-9 w-px bg-white/15 sm:-left-5" />}
                <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.13em] text-slate-400 sm:text-xs">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-400"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Explore the chapter</span>
        <motion.span animate={{ y: [0, 7, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown className="h-5 w-5 text-asme-cyan" />
        </motion.span>
      </motion.a>
    </section>
  );
}
