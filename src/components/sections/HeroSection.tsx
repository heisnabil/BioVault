"use client";

import { motion } from "framer-motion";
import { ArrowRight, Fingerprint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaceScan } from "@/components/animations/FaceScan";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-900/40 via-black to-black" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Gradient orbs */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start pt-10 lg:pt-0">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-8"
            >
              <Fingerprint className="w-4 h-4 text-white/50" />
              <span className="text-xs font-medium text-white/80 tracking-wide uppercase">
                Biometric Wallet Engine
              </span>
            </motion.div>

            {/* Hand-writing effect for headline */}
            <div className="relative mb-2 w-full flex justify-center lg:justify-start">
              <HandWrittenTitle
                title="No Seed Phrases."
                subtitle=""
              />
            </div>

            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            >
              Just <span className="text-white/40">You.</span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-lg lg:max-w-md mx-auto lg:mx-0 mb-10 leading-relaxed font-normal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            >
              The first biometric-powered Web3 wallet. Your face deterministicly generates your keys in seconds. Privacy-first, zero-knowledge, zero-friction.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
            >
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white hover:bg-zinc-200 text-black font-semibold rounded-full px-8 h-12 text-sm transition-all group"
              >
                Start Building
                <ArrowRight className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto rounded-full px-8 h-12 text-sm border-white/10 text-white/70 hover:bg-white/5 hover:text-white transition-all"
              >
                Read the Docs
              </Button>
            </motion.div>
          </div>

          <motion.div
            className="flex-1 w-full flex justify-center lg:justify-end"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative">
              <FaceScan />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
