"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";

const titleWords = ["Engineering", "Excellence", "Through", "Innovation"];

export function HeroSection() {
  return (
    <section className="asme-hero relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="asme-hero-grid absolute inset-0" aria-hidden="true" />
      <div className="asme-hero-glow absolute inset-0" aria-hidden="true" />
      <div className="asme-hero-vignette absolute inset-0" aria-hidden="true" />
      <div className="asme-hero-orbit asme-hero-orbit-one" aria-hidden="true" />
      <div className="asme-hero-orbit asme-hero-orbit-two" aria-hidden="true" />
      <div className="asme-hero-content container-custom relative z-10 w-full pt-28 pb-28">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="asme-hero-eyebrow mb-8 inline-flex items-center gap-3"
          >
            <span className="asme-eyebrow-mark"><Sparkles className="h-3.5 w-3.5" /></span>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-asme-cyan sm:text-sm">
              ASME VIT Chennai Student Chapter
            </span>
          </motion.div>

          <h1 className="asme-hero-title max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-[6.3rem]">
            {titleWords.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 44, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.85, delay: 0.12 + i * 0.11, ease: [0.22, 1, 0.36, 1] }}
                className="mr-[0.19em] inline-block"
              >
                <span className={i === 0 || i === 3 ? "gradient-text" : "text-foreground"}>{word}</span>
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.62 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl"
          >
            {SITE_CONFIG.tagline}. Join India&apos;s most active mechanical engineering student chapter and unlock your potential.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.76 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link href="/login">
              <Button variant="glow" size="lg" className="group asme-primary-action">
                Join ASME <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/events">
              <Button variant="secondary" size="lg" className="group asme-secondary-action">
                Explore Events <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.94 }}
            className="asme-hero-metrics mt-16 flex items-center gap-7 sm:gap-10"
          >
            {[[ "450+", "Active Members" ], [ "85+", "Events Hosted" ], [ "12", "Years Strong" ]].map(([value, label], i) => (
              <div key={label} className="relative">
                {i > 0 && <span className="absolute -left-4 top-1 h-9 w-px bg-white/15 sm:-left-5" />}
                <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-slate-400 sm:text-xs">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.35 }}
        className="asme-scroll-cue absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-400"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Explore the chapter</span>
        <motion.span animate={{ y: [0, 7, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown className="h-5 w-5 text-asme-cyan" />
        </motion.span>
      </motion.a>
    </section>
  );
}
