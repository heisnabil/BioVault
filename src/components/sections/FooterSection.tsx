"use client";

import { motion } from "framer-motion";
import { Copy, Plus } from "lucide-react";

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white pt-24 overflow-hidden border-t border-white/10">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-black pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16">
          <div className="max-w-md">
            <h3 className="text-3xl font-semibold tracking-tight text-white mb-6">
              BioVault.
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-8">
              Decentralized biometric infrastructure for the next billion users. Secure, seedless, strictly non-custodial.
            </p>

            <button
              onClick={() => {
                navigator.clipboard.writeText("npm install @biovault/react");
              }}
              className="group flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-4 py-2 text-xs font-mono text-white/70 transition-colors"
            >
              <span className="text-white/40">$</span>
              npm install @biovault/react
              <Copy className="w-3 h-3 ml-2 opacity-50 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16 text-sm">
            <div className="flex flex-col gap-4">
              <h4 className="font-medium text-white mb-2">Developers</h4>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">Documentation</a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">SDK</a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">GitHub</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-medium text-white mb-2">Company</h4>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">About</a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">Blog</a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">Careers</a>
            </div>
            <div className="flex flex-col gap-4 col-span-2 sm:col-span-1">
              <h4 className="font-medium text-white mb-2">Legal</h4>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>

        {/* Diagonal Tape Decoration */}
        <div className="relative w-full h-px bg-white/10 my-10">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 bg-black px-4 text-white/50 text-xs">
            {/* SVG inline icon replacing deleted icons */}
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 hover:text-white transition-colors cursor-pointer">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>
          <div className="absolute top-1/2 left-2/4 -translate-y-1/2 bg-black px-4 text-white/50 text-xs">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 hover:text-white transition-colors cursor-pointer">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </div>
        </div>

        {/* Bottom Status & Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mt-8">
          <div className="flex items-center gap-3 text-xs text-white/40">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mt-[1px]" />
            Systems Operational
          </div>

          <div className="flex items-center gap-2 text-xs text-white/40">
            © {currentYear} BioVault Labs Inc.
            <div className="w-1 h-1 rounded-full bg-white/20 mx-2" />
            All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
