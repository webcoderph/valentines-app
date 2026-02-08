"use client";

import ValentineForm from "./components/ValentineForm";
import { motion } from "framer-motion";
import FloatingHearts from "./components/FloatingHearts";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-white dark:from-black dark:via-gray-900 dark:to-black font-sans overflow-hidden">
      
 

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex w-full max-w-4xl flex-col rounded-3xl bg-white dark:bg-gray-900 p-10 shadow-2xl sm:p-16"
      >
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-pink-600 dark:text-pink-400 mb-6 text-center sm:text-left"
        >
          Send Your Valentine 💌
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-600 dark:text-gray-300 mb-10 text-center sm:text-left"
        >
          Create a beautiful, animated Valentine’s card and send it via email. Make someone’s day extra special! 💖
        </motion.p>

        {/* Valentine Form */}
        <ValentineForm />
                   {/* Floating Hearts Background */}
      <FloatingHearts />
      </motion.div>

    </div>
  );
}
