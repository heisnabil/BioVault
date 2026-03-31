"use client";

import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/common/FadeIn";
import { ShieldAlert, Users, Database } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SECURITY_ITEMS = [
  {
    icon: Database,
    title: "Zero-Knowledge Architecture",
    description: "Your biometric template is never saved. The hash operates exclusively in RAM and resolves into your standard key pair without touching persistent storage.",
  },
  {
    icon: Users,
    title: "No Central Servers",
    description: "Because the biometric map strictly acts as a private key generator, there's no central database holding hashes. The mathematical guarantee is strictly client-side.",
  },
  {
    icon: ShieldAlert,
    title: "Liveness Protection",
    description: "Sensor fusion prevents photos, high-res video, or silicon masks from tricking the system. True 3D depth extraction validates active human presence.",
  },
];

export function SecuritySection() {
  return (
    <section id="security" className="relative py-24 md:py-32 overflow-hidden bg-black border-b border-white/5">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-zinc-500/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
                <span className="text-xs font-medium text-white/50 tracking-wide uppercase">
                  Security
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6 leading-tight">
                Designed to be mathematically unbreakable.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg">
                We eliminated the weakest link in cryptographic security—human memory. BioVault guarantees sole ownership of digital assets by binding the keys to physical liveness.
              </p>
            </FadeIn>

            <StaggerContainer staggerDelay={0.15} className="space-y-8 max-w-lg">
              {SECURITY_ITEMS.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <item.icon className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-white mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <FadeIn direction="left" delay={0.2} className="relative z-10 w-full max-w-xl mx-auto lg:mx-0">
            {/* Visual wrapper */}
            <div className="w-full bg-zinc-950 border border-white/10 rounded-2xl shadow-2xl p-6 md:p-10 relative overflow-hidden backdrop-blur-sm">
              <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 blur-[100px] rounded-full pointer-events-none" />

              <div className="flex items-center justify-between mb-8 pb-8 border-b border-white/5">
                <div>
                  <h3 className="text-lg font-medium text-white tracking-tight">Technical Overview</h3>
                  <p className="text-sm text-muted-foreground">Architectural mechanics</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>

              <Accordion className="w-full">
                <AccordionItem value="item-1" className="bg-transparent border-white/5">
                  <AccordionTrigger className="text-white hover:text-white/80 py-4 text-left">
                    How is the entropy extracted?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm">
                    We use a multi-layer Neural Network that scans over 30,000 invisible IR dots projected onto your face. It generates a high-entropy string that acts as your seed phase.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="bg-transparent border-white/5">
                  <AccordionTrigger className="text-white hover:text-white/80 py-4 text-left">
                    What if someone forces me to scan?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm">
                    BioVault includes an implicit "duress scan" feature. By activating a specific subtle facial expression, the generated keys unlock a decoy vault.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="bg-transparent border-white/5 border-b-0">
                  <AccordionTrigger className="text-white hover:text-white/80 py-4 text-left">
                    Is the data cloud-synced?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm">
                    No. Biometric data never leaves the Secure Enclave of your hardware. Only the finalized transaction signature is broadcasted to the network.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
