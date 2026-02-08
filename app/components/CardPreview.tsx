"use client";

import { motion } from "framer-motion";

type Props = {
  to: string;
  from: string;
  message: string;
  emoji: string;
  bg: string;
};

export default function CardPreview({
  to,
  from,
  message,
  emoji,
  bg,
}: Props) {
  return (
    <motion.div
      key={`${to}-${message}`}
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      whileHover={{ y: -4 }}
      className="rounded-2xl p-6 shadow-xl text-center"
      style={{ backgroundColor: bg }}
    >
      <motion.h2
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="text-2xl font-bold mb-2"
      >
        {emoji} Happy Valentine’s Day {emoji}
      </motion.h2>

      <p className="mb-4">Dear {to || "Someone Special"},</p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="italic mb-6"
      >
        “{message || "Your message will appear here 💌"}”
      </motion.p>

      <p className="font-semibold">— {from || "Your Name"}</p>
    </motion.div>
  );
}
