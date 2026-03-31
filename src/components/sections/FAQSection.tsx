"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/common/FadeIn";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do you store my biometric data?",
    answer:
      "Absolutely not. BioVault uses zero-knowledge proofs. We only store an irreversible mathematical hash. If someone breached our database, they'd find random numbers, not faces.",
  },
  {
    question: "What happens if I wear glasses, grow a beard, or age?",
    answer:
      "The underlying neural net focuses on skeletal and immutable topological features. Minor physical changes, glasses, makeup, and aging do not affect the deterministic hash output up to a configurable threshold.",
  },
  {
    question: "I lost my phone. How do I recover my wallet?",
    answer:
      "Simply download the app on your new device and scan your face again. Since the private key is deterministically generated from your biometrics, your face acts as the permanent cross-device backup.",
  },
  {
    question: "Is this secure against deepfakes or 3D masks?",
    answer:
      "Yes. We use active liveness detection and multi-spectral sensor fusion (IR depth analysis) which is standard on modern mobile devices. High-res video or silicone masks lack the required thermal signatures and depth variance.",
  },
  {
    question: "Which blockchains does BioVault support?",
    answer:
      "Our core biometric derivation engine produces standard ECDSA and EdDSA key pairs, making it universally compatible with Ethereum, Solana, Cosmos, Aptos, and Bitcoin.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="relative py-24 md:py-32 overflow-hidden bg-black border-b border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-slate-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="text-xs font-medium text-white/50 tracking-wide uppercase">
              FAQ
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Common questions.
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Everything you need to know about the transition to seedless authentication.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-12 max-w-3xl mx-auto">
          <FadeIn delay={0.2} className="relative mx-auto w-full group">
            <div className="bg-zinc-950/80 rounded-2xl p-6 md:p-10 border border-white/10 shadow-xl backdrop-blur-sm overflow-hidden">
              <Accordion className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="bg-transparent border-white/5 py-2"
                  >
                    <AccordionTrigger className="text-white hover:text-white/80 py-4 text-left font-medium text-base">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base pr-10">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
