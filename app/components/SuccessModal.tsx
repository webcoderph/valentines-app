"use client";

import { motion, AnimatePresence } from "framer-motion";

type SuccessModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function SuccessModal({
  open,
  onClose,
}: SuccessModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="fixed z-50 inset-0 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6 }}
                className="text-5xl mb-4"
              >
                💌
              </motion.div>

              <h2 className="text-xl font-bold mb-2">
                Valentine Sent!
              </h2>

              <p className="text-gray-600 mb-6">
                Your Valentine has been delivered with love 💖
              </p>

              <button
                onClick={onClose}
                className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600"
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
