"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, Calendar, Crown } from "lucide-react";

const stagger = 0.12;
const container = {
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay: i * stagger,
    },
  }),
};

const cards = [
  { hidden: { opacity: 0, y: 40 }, i: 0 },
  { hidden: { opacity: 0, y: -20 }, i: 1 },
  { hidden: { opacity: 0, x: 20 }, i: 2 },
  { hidden: { opacity: 0, y: 30 }, i: 3 },
  { hidden: { opacity: 0, x: -20, y: -20 }, i: 4 },
];

export default function BentoGrid() {
  return (
    <section className="paper-texture mx-auto max-w-[1280px] px-[80px] py-[120px]">
      <motion.p
        className="mb-4 text-center text-xs uppercase tracking-[0.25em] text-[#C4A882]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        功能一览
      </motion.p>
      <motion.h2
        className="mb-16 whitespace-pre-line text-center font-[family-name:var(--font-serif)] text-4xl font-light leading-[1.1] text-[#2C2825] md:text-5xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {`为你精心设计的\n每一处细节`}
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        <motion.article
          custom={cards[0].i}
          initial={cards[0].hidden}
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          variants={container}
          className="group relative col-span-2 row-span-2 overflow-hidden rounded-2xl transition-all duration-500"
        >
          <div className="relative size-full min-h-[320px] md:min-h-[400px]">
            <Image
              src="https://images.unsplash.com/photo-1730094485174-e543677a2a24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDEwODd8&ixlib=rb-4.1.0&q=80&w=1080"
              alt=""
              fill
              unoptimized
              className="img-warm object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C2825]/80 via-[#2C2825]/20 to-transparent" />
            <span className="absolute right-4 top-4 rounded-full bg-[#C4A882]/20 px-3 py-1 text-xs text-[#C4A882]">
              核心功能
            </span>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="mb-1 font-[family-name:var(--font-serif)] text-2xl font-medium transition-transform duration-500 group-hover:-translate-y-1 md:text-3xl">
                AR 实景预览
              </h3>
              <p className="text-sm text-white/90">
                将家具放入你的空间，所见即所得
              </p>
            </div>
          </div>
        </motion.article>

        <motion.article
          custom={cards[1].i}
          initial={cards[1].hidden}
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          variants={container}
          className="group flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#F0EBE3] p-6 transition-all duration-500 hover:bg-[#E8E2D9]"
        >
          <Sparkles className="mb-3 size-8 text-[#C4A882] transition-transform duration-500 group-hover:rotate-12" />
          <h3 className="font-[family-name:var(--font-serif)] text-lg font-medium text-[#2C2825]">
            智能推荐
          </h3>
        </motion.article>

        <motion.article
          custom={cards[2].i}
          initial={cards[2].hidden}
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          variants={container}
          className="group flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#2C2825] p-6 text-white transition-all duration-500 hover:bg-[#3a3633]"
        >
          <Calendar className="mb-3 size-8 text-[#FAF8F5]" />
          <h3 className="font-[family-name:var(--font-serif)] text-lg font-medium">
            预约到店
          </h3>
        </motion.article>

        <motion.article
          custom={cards[3].i}
          initial={cards[3].hidden}
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          variants={container}
          className="group col-span-2 flex items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#C4A882]/10 to-[#F0EBE3] p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
        >
          <Crown className="size-10 shrink-0 text-[#C4A882]" />
          <p className="text-sm text-[#2C2825]">
            新人注册享 9 折 · 生日专属礼遇 · 优先预览新品
          </p>
        </motion.article>

        <motion.article
          custom={cards[4].i}
          initial={cards[4].hidden}
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          variants={container}
          className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#F0EBE3] pb-12 pt-6 transition-all duration-500"
        >
          <div className="relative size-28">
            <div className="absolute left-0 top-0 z-0 size-16 overflow-hidden rounded-lg shadow-md transition-transform duration-500 group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:-rotate-12">
              <Image
                src="https://images.unsplash.com/photo-1706523051723-d01f22e0ee79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDExMzF8&ixlib=rb-4.1.0&q=80&w=1080"
                alt=""
                fill
                unoptimized
                className="img-warm object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 z-10 size-20 overflow-hidden rounded-lg shadow-lg transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6">
              <Image
                src="https://images.unsplash.com/photo-1759300208443-e2450c3cac36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDExMzJ8&ixlib=rb-4.1.0&q=80&w=1080"
                alt=""
                fill
                unoptimized
                className="img-warm object-cover"
              />
            </div>
          </div>
          <h3 className="absolute bottom-4 left-0 right-0 text-center font-[family-name:var(--font-serif)] text-lg font-medium text-[#2C2825]">
            灵感图集
          </h3>
        </motion.article>
      </div>
    </section>
  );
}
