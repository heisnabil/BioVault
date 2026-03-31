"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/common/FadeIn";
import { TypographyBlockquote } from "@/components/ui/typography-blockquote";
import { CheckCircle2 } from "lucide-react";

export function SolutionSection() {
  return (
    <section id="solution" className="relative py-24 md:py-32 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black pointer-events-none" />
      
      {/* Subtle center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
            <CheckCircle2 className="w-4 h-4 text-zinc-400" />
            <span className="text-xs font-medium text-white/50 uppercase tracking-widest">
              The Evolution
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tighter mb-8 leading-tight text-white/90">
            A radical departure from passwords.
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-16">
            BioVault uses zero-knowledge biometric hashes to compute your private keys in memory. When you log out, your key disappears. When you return, your face recreates it.
          </p>

          <TypographyBlockquote className="text-xl md:text-2xl lg:text-3xl font-light italic leading-snug text-white/80 max-w-3xl mx-auto border-l-4 border-white/20 pl-6">
            "Your identity isn't something you memorize. It's something you are. The future of authentication is inherently biological."
          </TypographyBlockquote>
        </FadeIn>
      </div>
    </section>
  );
}
