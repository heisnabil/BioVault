"use client";

import { motion } from "framer-motion";

export function FaceScan() {
  return (
    <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] flex items-center justify-center">
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Scanning ring 1 */}
      <motion.div
        className="absolute inset-4 rounded-full border border-white/20"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.3, 0.6, 0.3],
          rotate: [0, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Scanning ring 2 */}
      <motion.div
        className="absolute inset-8 rounded-full border border-white/10"
        animate={{
          scale: [1.05, 1, 1.05],
          opacity: [0.4, 0.7, 0.4],
          rotate: [360, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Scanning ring 3 */}
      <motion.div
        className="absolute inset-12 rounded-full border-2 border-white/10"
        style={{
          borderStyle: "dashed",
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Inner glow */}
      <motion.div
        className="absolute inset-16 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(167,139,250,0.1) 0%, rgba(255,255,255,0.05) 50%, transparent 100%)",
        }}
        animate={{
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Face outline SVG */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute w-32 h-32 md:w-40 md:h-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <motion.ellipse
          cx="100"
          cy="90"
          rx="45"
          ry="55"
          fill="none"
          stroke="url(#faceGradient)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
        {/* Left eye */}
        <motion.circle
          cx="82"
          cy="80"
          r="4"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="1.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        />
        {/* Right eye */}
        <motion.circle
          cx="118"
          cy="80"
          r="4"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="1.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.7, duration: 0.5 }}
        />
        {/* Nose */}
        <motion.line
          x1="100"
          y1="88"
          x2="100"
          y2="100"
          stroke="#ffffff"
          strokeWidth="1"
          strokeOpacity="0.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        />
        {/* Mouth */}
        <motion.path
          d="M 88 110 Q 100 120 112 110"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 2.2, duration: 0.5 }}
        />
        <defs>
          <linearGradient id="faceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Scan line */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-2/3 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, #a78bfa, #ffffff, transparent)",
          boxShadow: "0 0 20px rgba(167,139,250,0.4)",
        }}
        animate={{
          top: ["25%", "75%", "25%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Corner brackets */}
      <div className="absolute inset-6 pointer-events-none">
        {/* Top-left */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/20 rounded-tl-lg" />
        {/* Top-right */}
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/20 rounded-tr-lg" />
        {/* Bottom-left */}
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/20 rounded-bl-lg" />
        {/* Bottom-right */}
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/20 rounded-br-lg" />
      </div>

      {/* Data points */}
      {[
        { x: "20%", y: "30%", delay: 1 },
        { x: "75%", y: "25%", delay: 1.5 },
        { x: "80%", y: "60%", delay: 2 },
        { x: "15%", y: "70%", delay: 2.5 },
        { x: "50%", y: "85%", delay: 3 },
      ].map((point, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-white/50"
          style={{ left: point.x, top: point.y }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2,
            delay: point.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Status text */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-mono text-white/50 tracking-wider"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        SCANNING BIOMETRICS...
      </motion.div>
    </div>
  );
}
