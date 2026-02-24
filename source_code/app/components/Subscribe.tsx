"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Subscribe() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="paper-texture w-full bg-[#F0EBE3] py-[100px]">
      <motion.div
        className="mx-auto max-w-xl px-4 text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      >
        <h2 className="mb-4 font-[family-name:var(--font-serif)] text-3xl font-light text-[#2C2825]">
          抢先知道新品上线
        </h2>
        <p className="mb-8 text-[#8C8278]">
          订阅我们的通讯，获取独家优惠与设计灵感
        </p>

        {submitted ? (
          <motion.div
            className="rounded-full bg-white/80 py-4 font-medium text-[#7B8E72]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            ✓ 订阅成功，感谢关注
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex overflow-hidden rounded-full bg-white shadow-sm">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 rounded-l-full border-0 px-6 py-4 text-[#2C2825] placeholder:text-[#8C8278]/60 focus:outline-none focus:ring-2 focus:ring-[#C4A882]/30"
              />
              <button
                type="submit"
                className="rounded-r-full bg-[#2C2825] px-8 py-4 font-medium text-[#FAF8F5] transition-colors hover:bg-[#C4A882]"
              >
                订阅
              </button>
            </div>
            <p className="text-xs text-[#8C8278]/60">
              我们尊重你的隐私，随时可以退订
            </p>
          </form>
        )}
      </motion.div>
    </section>
  );
}
