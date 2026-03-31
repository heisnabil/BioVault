"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/common/FadeIn";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Developer",
    price: "Free",
    description: "For rapid prototyping and hackathons.",
    features: [
      "1,000 MAUs",
      "EVM network support",
      "Standard face scanning",
      "Community discord support",
    ],
    limitations: [
      "No custom branding",
      "Shared IP rate limits",
    ],
    cta: "Start Building",
    accent: false,
  },
  {
    name: "Enterprise",
    price: "$299",
    period: "/mo",
    description: "For scaling production applications.",
    features: [
      "Unlimited MAUs",
      "All chains (EVM, SVM, MoveVM)",
      "Liveness & spoof-proof sensors",
      "White-label UI integration",
      "Dedicated slack channel",
      "Priority SLA",
    ],
    limitations: [],
    cta: "Contact Sales",
    accent: true,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 md:py-32 overflow-hidden bg-black border-b border-white/5">
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="text-xs font-medium text-white/50 tracking-wide uppercase">
              Pricing
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Transparent scalability.
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Integrate BioVault SDK and eliminate seed phrases for your users today.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <FadeIn
              key={plan.name}
              delay={index * 0.15}
              className="relative group h-full"
            >
              <div
                className={`flex flex-col h-full bg-zinc-950/80 rounded-2xl p-8 md:p-12 border backdrop-blur-sm transition-all duration-300 ${
                  plan.accent
                    ? "border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.05)]"
                    : "border-white/10"
                }`}
              >
                {/* Header */}
                <div className="mb-8">
                  <h3 className="text-xl font-medium tracking-tight text-white mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-4 text-white">
                    <span className="text-4xl md:text-5xl font-semibold tracking-tighter">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-lg text-white/50 font-normal">
                        {plan.period}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed h-10">
                    {plan.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="flex-1 space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-white/70 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/80">{feature}</span>
                    </li>
                  ))}
                  {plan.limitations.map((limit) => (
                    <li key={limit} className="flex items-start gap-3 opacity-50">
                      <X className="w-5 h-5 text-white/40 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/50">{limit}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  className={`w-full h-12 rounded-full font-medium transition-colors ${
                    plan.accent
                      ? "bg-white text-black hover:bg-zinc-200"
                      : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
