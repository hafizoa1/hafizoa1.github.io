"use client";

import { motion, useReducedMotion } from "framer-motion";

const STEPS = 6;

// Six green strips that drop away once, when the site first opens.
const StairTransition = () => {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-40 flex pointer-events-none overflow-hidden">
      {[...Array(STEPS)].map((_, index) => (
        <motion.div
          key={index}
          className="relative h-full w-full bg-ring"
          initial={{ top: "0%" }}
          animate={{ top: "100%" }}
          transition={{ duration: 0.4, ease: "easeInOut", delay: (STEPS - index - 1) * 0.06 }}
        />
      ))}
    </div>
  );
};

export default StairTransition;
