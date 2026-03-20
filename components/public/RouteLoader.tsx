"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// Used in loading.tsx files — no auto-hide timer.
// Next.js automatically unmounts this when the page data is ready.
export function RouteLoader() {
  return (
    <div className="fixed inset-0 z-200 flex flex-col items-center justify-center gap-10 bg-zinc-50 dark:bg-zinc-950">
      {/* Spinning arc + monogram */}
      <div className="relative flex items-center justify-center">
        {/* Outer rotating arc */}
        <motion.svg
          width="88"
          height="88"
          viewBox="0 0 88 88"
          className="absolute"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        >
          <defs>
            <linearGradient id="arcGradRoute" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="1" />
            </linearGradient>
          </defs>
          <circle
            cx="44" cy="44" r="40"
            fill="none"
            stroke="url(#arcGradRoute)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="200 52"
          />
        </motion.svg>

        {/* Inner pulse ring */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute h-16 w-16 rounded-full bg-indigo-500/20"
        />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative flex h-14 w-14 items-center justify-center"
        >
          <Image src="/mylogo.png" alt="Logo" width={48} height={48} className="object-contain dark:invert" />
        </motion.div>
      </div>

      {/* Infinite shimmer bar */}
      <div className="h-px w-28 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <motion.div
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
          animate={{ x: ["-100%", "300%"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
