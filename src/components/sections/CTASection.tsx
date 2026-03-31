import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import { FadeIn } from "@/components/common/FadeIn";

export function CTASection() {
  return (
    <section className="relative overflow-hidden w-full py-32 bg-black border-y border-white/5">
      <div className="absolute inset-0 bg-zinc-950/20" />
      
      {/* Subtle grid base */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Center highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <FadeIn className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 shadow-2xl backdrop-blur-sm">
            <svg
              className="w-8 h-8 text-white/80"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tighter text-white mb-6 leading-tight">
            Stop losing users to seed phrases.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
            Integrate BioVault's biometric engine today and allow millions to access your decentralized application securely.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-white hover:bg-zinc-200 text-black font-semibold rounded-full px-8 h-12 text-sm transition-all group"
            >
              Get Started
              <MoveRight className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto rounded-full px-8 h-12 text-sm border-white/10 text-white/70 hover:bg-white/5 hover:text-white transition-all"
            >
              Contact Sales
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
