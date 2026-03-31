"use client";

import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/common/FadeIn";
import { ScanFace, Hash, Wallet, Unlock } from "lucide-react";

const steps = [
  {
    icon: ScanFace,
    title: "Capture Face",
    description: "Camera scans unique topography.",
    step: "01",
  },
  {
    icon: Hash,
    title: "Derive Hash",
    description: "Deep secure enclave processing.",
    step: "02",
  },
  {
    icon: Wallet,
    title: "Generate Key",
    description: "Deterministic private key creation.",
    step: "03",
  },
  {
    icon: Unlock,
    title: "Access Wallet",
    description: "Sign and transact instantly.",
    step: "04",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 bg-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between border-b border-white/10 pb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
              <span className="text-xs font-medium text-white/50 tracking-wide uppercase">
                Architecture
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4">
              Deterministic key generation.
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-md mt-6 md:mt-0">
            From optical scan to a usable blockchain wallet in ~1.5s, secured entirely on-device.
          </p>
        </FadeIn>

        <StaggerContainer
          staggerDelay={0.1}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden"
        >
          {steps.map((step, i) => (
            <StaggerItem key={step.title}>
              <div className="bg-black/80 backdrop-blur-md p-8 sm:p-10 h-full flex flex-col group relative transition-colors hover:bg-zinc-900/50 cursor-default">
                <div className="text-4xl font-light text-white/10 mb-8 font-mono tracking-tighter transition-colors group-hover:text-white/20">
                  {step.step}
                </div>

                <div className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center mb-6">
                  <step.icon className="w-5 h-5 text-white/70" />
                </div>

                <h3 className="text-lg font-medium tracking-tight text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Progress bar effect on hover */}
                <motion.div 
                  className="absolute bottom-0 left-0 h-1 bg-white/20 w-0 group-hover:w-full transition-all duration-700 ease-out" 
                />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
