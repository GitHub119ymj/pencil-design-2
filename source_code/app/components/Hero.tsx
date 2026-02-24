"use client";

import { Apple, Play } from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { y: 40, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

const stagger = 0.15;

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-end overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1766733041960-0de62f403e7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDA5MzN8&ixlib=rb-4.1.0&q=80&w=1080"
        alt=""
        loading="eager"
        className="absolute inset-0 size-full object-cover img-warm animate-[kenburns_3s_ease-out_forwards]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/50 to-transparent" />
      <div className="relative z-10 flex flex-col items-center pb-20 text-center md:pb-32">
        <motion.div
          className="mb-6 flex items-center justify-center gap-3"
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 0 }}
        >
          <span className="h-px w-8 bg-[#C4A882]" />
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#C4A882]">
            MOKU APP 全新上线
          </span>
        </motion.div>
        <motion.h1
          className="mb-6 whitespace-pre-line font-[family-name:var(--font-serif)] text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.05] text-[#2C2825]"
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: stagger }}
        >
          {`将美好设计\n收入掌心`}
        </motion.h1>
        <motion.p
          className="mb-10 max-w-md whitespace-pre-line text-lg text-[#8C8278]"
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: stagger * 2 }}
        >
          {`浏览系列 · 预约体验 · 专属优惠\n尽在 MOKU App`}
        </motion.p>
        <motion.div
          className="mb-4 flex flex-col items-center gap-4 sm:flex-row sm:gap-4"
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: stagger * 3 }}
        >
          <a
            href="#"
            className="flex items-center gap-2 rounded-full bg-[#2C2825] px-8 py-4 text-[#FAF8F5] transition-all duration-300 hover:scale-[1.02] hover:bg-[#C4A882] hover:text-[#2C2825] active:scale-[0.98] active:bg-[#A67B5B]"
          >
            <Apple className="size-5" />
            <span>App Store 下载</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-2 rounded-full border border-[#2C2825] bg-transparent px-8 py-4 text-[#2C2825] transition-colors duration-300 hover:bg-[#2C2825] hover:text-[#FAF8F5]"
          >
            <Play className="size-5" />
            <span>Google Play</span>
          </a>
        </motion.div>
        <motion.p
          className="text-xs text-[#8C8278]/60"
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: stagger * 4 }}
        >
          支持 iOS 16+ / Android 12+
        </motion.p>
      </div>
      <motion.div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 opacity-60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: stagger * 5, duration: 0.8 }}
      >
        <span className="h-8 w-px bg-[#2C2825]" />
        <span className="size-1.5 animate-bounce rounded-full bg-[#2C2825]" />
      </motion.div>
    </section>
  );
}
