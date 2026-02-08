/* eslint-disable react-hooks/purity */
"use client";

import { motion } from "framer-motion";

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {[...Array(8)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 0],
            x: Math.random() * 200 - 100,
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: i * 0.8,
          }}
          className="absolute left-1/2 text-2xl"
        >
          💕
        </motion.span>
      ))}
    </div>
  );
}
