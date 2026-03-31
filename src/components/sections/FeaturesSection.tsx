"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Fingerprint,
  Shield,
  Zap,
  Eye,
  Lock,
  Smartphone,
  Globe,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/common/FadeIn";

const FEATURES = [
  {
    id: "seedless",
    label: "Seedless Architecture",
    icon: Lock,
    description: "Your biometric data constructs verifiable keys securely during computation. Keys are forgotten post-session.",
  },
  {
    id: "biometric",
    label: "Cryptographic Hashing",
    icon: Fingerprint,
    description: "Utilizes non-reversible neural nets to generate stable cryptographic identifiers from facial scans.",
  },
  {
    id: "instant",
    label: "Low Latency Authentication",
    icon: Zap,
    description: "Sign transactions in ~1.5 seconds. Faster than hardware wallets or manual entry.",
  },
  {
    id: "privacy",
    label: "Complete Isolation",
    icon: Eye,
    description: "Processing is sandboxed on-device. Zero network requests transmit your biometric data.",
  },
  {
    id: "secure",
    label: "Liveness Verification",
    icon: Shield,
    description: "Multi-modal sensors confirm the presence of a living user, stopping deepfakes and spoofing vectors.",
  },
  {
    id: "crossplatform",
    label: "Agnostic Ecosystem",
    icon: Smartphone,
    description: "Mobile and desktop support via FIDO2 and native secure element hardware integrations.",
  },
  {
    id: "multichain",
    label: "Multi-Protocol Keys",
    icon: Globe,
    description: "Compatible across EVM, SVM, and MoveVM ecosystems using universal signing primitives.",
  },
  {
    id: "recovery",
    label: "Implicit Recovery",
    icon: RefreshCw,
    description: "Lose a device, scan your face on a new one. The determinism ensures perfect wallet recovery.",
  },
];

const AUTO_PLAY_INTERVAL = 5000;

export function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % FEATURES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, [next, isPaused]);

  return (
    <section id="features" className="relative py-24 md:py-32 overflow-hidden bg-black border-b border-white/5">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-slate-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between border-b border-white/10 pb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
              <span className="text-xs font-medium text-white/50 tracking-wide uppercase">
                Infrastructure
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4">
              Enterprise-grade protocols.
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-md mt-6 md:mt-0">
            A secure foundation designed for high-value transactional safety.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="relative overflow-hidden rounded-2xl bg-zinc-950 border border-white/10 shadow-2xl">
            <div className="flex flex-col lg:flex-row min-h-[500px]">
              {/* Left: Feature list */}
              <div className="w-full lg:w-[40%] bg-white/[0.02] border-r border-white/5 flex flex-col items-start justify-center px-6 md:px-10 py-10 gap-2">
                {FEATURES.map((feature, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={feature.id}
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setIsPaused(true)}
                      onMouseLeave={() => setIsPaused(false)}
                      className={cn(
                        "w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 text-left border",
                        isActive
                          ? "bg-white/10 text-white border-white/10 shadow-sm"
                          : "text-white/40 hover:text-white/70 hover:bg-white/5 border-transparent"
                      )}
                    >
                      <feature.icon
                        className={cn(
                          "w-5 h-5 flex-shrink-0 transition-colors",
                          isActive ? "text-white" : "text-white/30"
                        )}
                      />
                      <span className="text-sm font-medium tracking-tight">
                        {feature.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Feature detail */}
              <div className="flex-1 flex items-center justify-center p-8 md:p-12 lg:p-20 bg-black/40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="flex flex-col items-start max-w-xl"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8">
                      {(() => {
                        const Icon = FEATURES[activeIndex].icon;
                        return <Icon className="w-8 h-8 text-white/80" />;
                      })()}
                    </div>
                    <h3 className="text-2xl md:text-4xl font-semibold tracking-tight text-white mb-6">
                      {FEATURES[activeIndex].label}
                    </h3>
                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                      {FEATURES[activeIndex].description}
                    </p>

                    {/* Progress indicator */}
                    <div className="flex items-center gap-2 mt-12 w-full">
                      {FEATURES.map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "h-1 rounded-full transition-all duration-500",
                            i === activeIndex
                              ? "flex-1 bg-white/40"
                              : "w-4 bg-white/10"
                          )}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
