"use client";

import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/common/FadeIn";
import { KeyRound, ShieldAlert, MonitorX } from "lucide-react";
import { cn } from "@/lib/utils";

const problems = [
  {
    icon: KeyRound,
    title: "Seed Phrases Are Fragile",
    description:
      "Writing down 12 words on paper is a 19th-century solution to a 21st-century problem. They get lost, burned, or forgotten — permanently destroying access to your assets.",
  },
  {
    icon: MonitorX,
    title: "Onboarding Is Friction",
    description:
      "Averaging 15 steps just to create a wallet. New users abandon Web3 applications because expecting them to safely store cryptographic keys is an unrealistic burden.",
  },
  {
    icon: ShieldAlert,
    title: "Phishing Is Rampant",
    description:
      "90% of crypto exploits involve compromised private keys or social engineering. If your key exists statically, it is inherently vulnerable to theft.",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="relative py-24 md:py-32 overflow-hidden bg-black border-y border-white/5">
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-zinc-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="text-xs font-medium text-white/50 tracking-wider uppercase">
              The Reality
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6 leading-tight">
            Web3 onboarding is <span className="text-zinc-500">fundamentally broken.</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We expect mainstream users to act as their own bank security guards. The result isn't self-sovereignty; it's anxiety and abandoned sign-ups.
          </p>
        </FadeIn>

        <StaggerContainer
          staggerDelay={0.15}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 relative"
        >
          {problems.map((problem) => (
            <StaggerItem key={problem.title}>
              <motion.div
                className="relative group h-full"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="bg-zinc-950/50 rounded-2xl p-8 h-full flex flex-col border border-white/5 backdrop-blur-sm hover:border-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                    <problem.icon className="w-5 h-5 text-white/70" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 tracking-tight">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
