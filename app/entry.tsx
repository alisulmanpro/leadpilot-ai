"use client";

import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Animate from a visible first frame so content is usable without JavaScript.
export function Entry({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} initial={{ opacity: 0.88, y: 10 }}
        animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay, ease: "easeOut" }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
