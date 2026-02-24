"use client";

import { Apple, Play, QrCode } from "lucide-react";
import { motion } from "framer-motion";

export default function DownloadCTA() {
  return (
    <section className="relative w-full py-32">
      <img
        src="https://images.unsplash.com/photo-1649083048269-8bfb755e7b87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDEzMjV8&ixlib=rb-4.1.0&q=80&w=1080"
        alt=""
        loading="eager"
        className="absolute inset-0 size-full object-cover img-warm"
      />
      <div className="absolute inset-0 bg-[#2C2825]/80" />
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="space-y-6"
        >
          <span className="block text-xs font-medium uppercase tracking-[0.25em] text-[#C4A882]">
            立即下载
          </span>
          <h2 className="whitespace-pre-line font-[family-name:var(--font-serif)] text-4xl font-light leading-tight text-[#FAF8F5] md:text-5xl">
            让 MOKU{"\n"}成为你的生活美学伙伴
          </h2>
          <p className="text-lg text-[#FAF8F5]/70">
            超过 50,000 位用户已在 App 中找到灵感
          </p>
        </motion.div>

        <motion.div
          className="mt-10 flex flex-col items-center gap-8 sm:flex-row sm:gap-6"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <a
            href="#"
            className="flex items-center gap-3 rounded-xl bg-[#2C2825] px-8 py-4 text-[#FAF8F5] transition-transform duration-300 hover:scale-105"
          >
            <Apple className="size-8" />
            <div className="text-left">
              <span className="block text-xs">Download on the</span>
              <span className="font-semibold">App Store</span>
            </div>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-xl bg-[#2C2825] px-8 py-4 text-[#FAF8F5] transition-transform duration-300 hover:scale-105"
          >
            <Play className="size-8" />
            <div className="text-left">
              <span className="block text-xs">Get it on</span>
              <span className="font-semibold">Google Play</span>
            </div>
          </a>
        </motion.div>

        <motion.div
          className="mt-12 flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <div className="flex size-28 items-center justify-center rounded-xl bg-white">
            <QrCode className="size-16 text-[#2C2825]" />
          </div>
          <span className="text-sm text-[#FAF8F5]/80">扫码直接下载</span>
        </motion.div>
      </div>
    </section>
  );
}
