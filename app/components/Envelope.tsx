"use client";

import { motion } from "framer-motion";

type EnvelopeProps = {
  open: boolean;
  onOpen?: () => void;
  children: React.ReactNode;
};

export default function Envelope({
  open,
  onOpen,
  children,
}: EnvelopeProps) {
  return (
    <div className="flex justify-center items-center">
      <div
        onClick={onOpen}
        className="relative w-72 h-48 cursor-pointer perspective-[1000px]"
      >
        {/* CARD */}
        <motion.div
          animate={{
            y: open ? -130 : 0,
            opacity: open ? 1 : 0,
            scale: open ? 1 : 0.95,
          }}
          transition={{ type: "spring", stiffness: 140, damping: 16 }}
          className={`absolute inset-4 rounded-xl bg-pink-100 shadow-xl p-4
            ${open ? "z-40" : "z-10"}`}
        >
          {children}
        </motion.div>

        {/* ENVELOPE BODY */}
        <div
          className={`absolute inset-0 bg-pink-200 rounded-b-xl
            ${open ? "z-10" : "z-30"}`}
        />

        {/* ENVELOPE FLAP */}
        <motion.div
          animate={{ rotateX: open ? 180 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{ transformOrigin: "top center" }}
          className={`absolute top-0 left-0 right-0 h-1/2 bg-pink-300 rounded-t-xl
            ${open ? "z-20" : "z-40"}`}
        />

        {/* HEART SEAL */}
        {!open && (
          <div className="absolute inset-0 z-50 flex items-center justify-center text-3xl">
            💖
          </div>
        )}
      </div>
    </div>
  );
}
