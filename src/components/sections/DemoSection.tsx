"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/common/FadeIn";
import {
  ScanFace,
  Fingerprint,
  Wallet,
  Send,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

const demoSteps = [
  {
    id: "scan",
    icon: ScanFace,
    label: "Scan Face",
    tooltip: "Initiates biometric scan via hardware API",
  },
  {
    id: "verify",
    icon: Fingerprint,
    label: "Verify Identity",
    tooltip: "Extracts secure identifier locally",
  },
  {
    id: "wallet",
    icon: Wallet,
    label: "Open Wallet",
    tooltip: "Computes ephemeral private keys",
  },
  {
    id: "send",
    icon: Send,
    label: "Sign Object",
    tooltip: "Cryptographically signs transaction",
  },
  {
    id: "confirm",
    icon: CheckCircle2,
    label: "Settled",
    tooltip: "Transaction finalized on network",
  },
];

export function DemoSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const runDemo = () => {
    setIsRunning(true);
    setActiveStep(0);

    demoSteps.forEach((_, i) => {
      setTimeout(() => {
        setActiveStep(i);
        if (i === demoSteps.length - 1) {
          setTimeout(() => setIsRunning(false), 1200);
        }
      }, i * 600);
    });
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-black border-b border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-zinc-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="text-xs font-medium text-white/50 tracking-wide uppercase">
              Interactive Demo
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Authentication measured in milliseconds.
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Experience the complete user flow. Zero seed phrases. Complete non-custodial custody.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="bg-zinc-950/80 rounded-2xl p-8 md:p-14 border border-white/10 shadow-xl backdrop-blur-sm relative overflow-hidden">
            {/* Minimal pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                 style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "20px 20px" }}
            />
            
            {/* Demo flow */}
            <TooltipProvider>
              <div className="relative z-10 flex items-center justify-center gap-2 md:gap-4 mb-16 flex-wrap">
                {demoSteps.map((step, i) => (
                  <div key={step.id} className="flex items-center gap-2 md:gap-4">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <motion.button
                          className={cn(
                            "relative flex flex-col items-center justify-center w-16 h-16 md:w-24 md:h-24 gap-3 bg-white/5 border border-white/10 rounded-xl transition-all duration-300 cursor-default",
                            i <= activeStep && isRunning
                              ? "bg-white/10 border-white/30 text-white shadow-lg"
                              : i === activeStep && !isRunning
                              ? "bg-white/[0.07] border-white/15 text-white/80"
                              : "text-white/30 opacity-60"
                          )}
                          whileHover={!isRunning ? { scale: 1.05 } : {}}
                          onClick={() => {
                            if (!isRunning) setActiveStep(i);
                          }}
                        >
                          <step.icon className="w-5 h-5 md:w-6 md:h-6" />
                          <span className="text-[9px] md:text-[10px] font-semibold uppercase tracking-wider hidden sm:block">
                            {step.label}
                          </span>
                          
                          {i === activeStep && isRunning && (
                            <motion.div
                              className="absolute inset-0 rounded-xl border border-white"
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: [1, 1.05, 1] }}
                              transition={{ duration: 0.5, repeat: Infinity, ease: "easeOut" }}
                            />
                          )}
                        </motion.button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="bottom"
                        className="bg-black border border-white/10 text-white/70 text-xs px-3 py-2"
                      >
                        {step.tooltip}
                      </TooltipContent>
                    </Tooltip>

                    {i < demoSteps.length - 1 && (
                      <div className="w-4 md:w-8 h-px bg-white/10 overflow-hidden relative">
                        {i < activeStep && isRunning && (
                           <motion.div 
                             className="absolute inset-0 bg-white" 
                             initial={{ x: "-100%" }}
                             animate={{ x: 0 }}
                             transition={{ duration: 0.3, ease: "easeOut" }}
                           />
                        )}
                        {i < activeStep && !isRunning && (
                           <div className="absolute inset-0 bg-white/30" />
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </TooltipProvider>

            {/* Status display */}
            <div className="text-center mb-10 relative z-10 h-16 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep + (isRunning ? "run" : "idle")}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 border border-white/10"
                >
                  {isRunning ? (
                    <>
                      <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      <span className="text-sm font-mono text-white/80 tracking-tight">
                        Executing: {demoSteps[activeStep].label}...
                      </span>
                    </>
                  ) : activeStep === demoSteps.length - 1 ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-white" />
                      <span className="text-sm font-mono text-white tracking-tight">
                        Transaction finalized successfully.
                      </span>
                    </>
                  ) : (
                    <span className="text-sm font-mono text-white/50 tracking-tight">
                      System standing by.
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Run button */}
            <div className="flex justify-center relative z-10">
              <Button
                onClick={runDemo}
                disabled={isRunning}
                className="bg-white hover:bg-zinc-200 text-black font-semibold rounded-full px-10 h-12 transition-colors disabled:opacity-50"
              >
                {isRunning ? "Simulating..." : "Begin Simulation"}
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
