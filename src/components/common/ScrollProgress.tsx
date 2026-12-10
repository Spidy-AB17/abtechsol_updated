import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/** Thin sky bar along the top edge that fills as the page scrolls. */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#027DBC]"
    />
  );
};
