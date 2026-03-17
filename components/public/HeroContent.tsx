"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const easing = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easing } },
};

interface HeroContentProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroContent({ children, className }: HeroContentProps) {
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      animate="show"
    >
      {children}
    </motion.div>
  );
}

export function HeroItem({ children, className }: HeroContentProps) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}
