/* eslint-disable react-hooks/set-state-in-effect */
// app/components/ValentineForm.tsx
"use client";

import { useEffect, useState } from "react";
import CardPreview from "./CardPreview";
import { cardTemplates } from "@/lib/templates";
import { motion } from "framer-motion";
import Envelope from "./Envelope";
import SuccessModal from "./SuccessModal";
import { containsBadWords } from "@/lib/filterBadWords";

export default function ValentineForm() {
  const [form, setForm] = useState({
    to: "",
    from: "",
    email: "",
    message: "",
    template: "classic",
  });

  const [cardData, setCardData] = useState({
    to: "",
    from: "",
    email: "",
    message: "",
    template: "classic",
  });
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    message?: string;
  }>({});

  const template = cardTemplates[form.template as keyof typeof cardTemplates];

  useEffect(() => {
    if (sent) setOpen(true);
  }, [sent]);

  const isValidEmail = (email: string) =>
    /^[^\s@]+@([^\s@]+\.)+[^\s@]{2,}$/.test(email.trim());

  function validate() {
    const newErrors: typeof errors = {};

    if (!isValidEmail(form.email)) {
      newErrors.email = "Enter a valid recipient email";
    }

    if (containsBadWords(form.message)) {
      newErrors.message =
        "Please keep your message respectful 💖 (bad words detected)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function sendCard() {
    if (!validate()) return;
    setIsSending(true);
    await fetch("/api/send-email", {
      method: "POST",
      body: JSON.stringify(form),
    });
    setCardData({ ...form });
    setSent(true);
    setForm({ to: "", from: "", email: "", message: "", template: "classic" });
    setIsSending(false);
  }

  return (
    <div className="flex flex-col md:flex-row gap-10 items-center justify-center w-full">
      {/* FORM */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full md:w-1/2 flex flex-col gap-4"
      >
        <input
          placeholder="To (max 20 chars)"
          value={form.to}
          maxLength={20}
          className="input"
          onChange={(e) => setForm({ ...form, to: e.target.value })}
        />
        <input
          placeholder="From (max 20 chars)"
          value={form.from}
          maxLength={20}
          className="input"
          onChange={(e) => setForm({ ...form, from: e.target.value })}
        />

        <input
          type="email"
          placeholder="Recipient Email"
          value={form.email}
          className={`input ${errors.email ? "border-red-400" : ""}`}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}

        <textarea
          placeholder="Your message"
          value={form.message}
          className="input h-32 resize-none"
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        {errors.message && (
          <p className="text-xs text-red-500">{errors.message}</p>
        )}

        <select
          value={form.template}
          className="input"
          onChange={(e) => setForm({ ...form, template: e.target.value })}
        >
          <option value="classic">Classic</option>
          <option value="cute">Cute</option>
          <option value="classy">Classy</option>
        </select>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
          onClick={sendCard}
          disabled={isSending}
          className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition"
        >
          {isSending ? "Sending..." : "Send Valentine 💖"}
        </motion.button>
      </motion.div>

      {/* ENVELOPE & CARD PREVIEW */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full md:w-1/2 flex justify-center"
      >
        <Envelope open={open} onOpen={() => setOpen(!open)}>
          <CardPreview {...cardData} {...template} />
        </Envelope>
      </motion.div>

      {/* SUCCESS MODAL */}
      <SuccessModal
        open={sent}
        onClose={() => {
          setSent(false);
        }}
      />
    </div>
  );
}
