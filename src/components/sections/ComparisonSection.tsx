"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/common/FadeIn";
import { Check, X, Shield, ShieldAlert } from "lucide-react";

export function ComparisonSection() {
  const rows = [
    {
      feature: "Account Recovery",
      traditional: "Seed Phrase",
      traditionalIcon: X,
      traditionalColor: "text-zinc-500",
      biovault: "Biometric Scan",
      biovaultIcon: Check,
      biovaultColor: "text-white/80",
    },
    {
      feature: "Hardware Requirements",
      traditional: "Trezor / Ledger",
      traditionalIcon: X,
      traditionalColor: "text-zinc-500",
      biovault: "Your Smartphone",
      biovaultIcon: Check,
      biovaultColor: "text-white/80",
    },
    {
      feature: "Vulnerability",
      traditional: "Phishing & Clipboard",
      traditionalIcon: X,
      traditionalColor: "text-zinc-500",
      biovault: "Liveness Check",
      biovaultIcon: Check,
      biovaultColor: "text-white/80",
    },
    {
      feature: "Onboarding Time",
      traditional: "5-10 Minutes",
      traditionalIcon: X,
      traditionalColor: "text-zinc-500",
      biovault: "1.5 Seconds",
      biovaultIcon: Check,
      biovaultColor: "text-white/80",
    },
  ];

  return (
    <section id="comparison" className="relative py-24 md:py-32 overflow-hidden bg-black border-b border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-slate-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="text-xs font-medium text-white/50 tracking-wide uppercase">
              The Standard
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            The era of paper wallets is over.
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Traditional hardware wallets belong in the past. Your users demand frictionless experiences without sacrificing absolute security.
          </p>
        </FadeIn>

        <FadeIn delay={0.2} className="relative mx-auto rounded-3xl border border-white/10 bg-zinc-950/80 p-6 md:p-10 shadow-2xl backdrop-blur-md overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="min-w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="pb-8 pt-4 px-4 font-medium text-muted-foreground text-base border-b border-white/10">
                    Capability
                  </th>
                  <th className="pb-8 pt-4 px-4 font-semibold text-zinc-500 text-lg border-b border-white/10 w-1/3">
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 opacity-50" />
                      Legacy Wallets
                    </div>
                  </th>
                  <th className="pb-8 pt-4 px-4 font-semibold text-white text-lg border-b border-white/10 w-1/3">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 opacity-80" />
                      BioVault
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index, duration: 0.5, ease: "easeOut" }}
                    className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-6 px-4 font-medium text-white/80">
                      {row.feature}
                    </td>
                    <td className="py-6 px-4">
                      <div className="flex items-center gap-3">
                        <row.traditionalIcon className={`w-4 h-4 ${row.traditionalColor}`} />
                        <span className="text-sm text-zinc-400">
                          {row.traditional}
                        </span>
                      </div>
                    </td>
                    <td className="py-6 px-4">
                      <div className="flex items-center gap-3">
                        <row.biovaultIcon className={`w-4 h-4 ${row.biovaultColor}`} />
                        <span className="text-sm font-medium text-white/90">
                          {row.biovault}
                        </span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
