"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const reviews = [
  {
    quote:
      "在 MOKU App 里选沙发，AR 预览直接放进我家客厅，尺寸和风格一目了然，省去了来回跑店的麻烦。",
    name: "林小姐",
    title: "上海 · 设计师",
    avatar:
      "https://images.unsplash.com/photo-1761635491338-f2767d72f997?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDEyOTh8&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    quote:
      "简约却不简单。每一件家具的细节都能在 App 里看清楚，材质、工艺、保养说明都很贴心。",
    name: "张先生",
    title: "北京 · 产品经理",
    avatar:
      "https://images.unsplash.com/photo-1761635491338-f2767d72f997?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDEyOTh8&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    quote:
      "订阅了新系列提醒，第一时间抢到了限量合作款。这种体验在传统家具店很难想象。",
    name: "陈女士",
    title: "深圳 · 创业者",
    avatar:
      "https://images.unsplash.com/photo-1761635491338-f2767d72f997?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDEyOTh8&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    quote:
      "从种草到下单，流程顺畅。配送也很准时，包装严实，开箱体验像拆一件礼物。",
    name: "王先生",
    title: "杭州 · 自由职业者",
    avatar:
      "https://images.unsplash.com/photo-1761635491338-f2767d72f997?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDEyOTh8&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [goNext]);

  return (
    <section className="w-full bg-[#2C2825] py-[120px]">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <span className="mb-8 block text-center text-xs font-medium uppercase tracking-[0.3em] text-[#C4A882]">
          用户心声
        </span>

        <div className="relative">
          <span
            className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 font-[family-name:var(--font-serif)] text-[8rem] italic leading-none text-[#C4A882]/20"
            aria-hidden
          >
            "
          </span>

          <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                className="flex flex-col items-center text-center"
              >
                <p className="mb-8 max-w-2xl font-[family-name:var(--font-serif)] text-xl italic text-[#FAF8F5]/90 md:text-2xl">
                  {reviews[activeIndex].quote}
                </p>
                <div className="mb-4 flex items-center gap-4">
                  <div className="relative size-12 overflow-hidden rounded-full">
                    <Image
                      src={reviews[activeIndex].avatar}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-[#FAF8F5]">
                      {reviews[activeIndex].name}
                    </p>
                    <p className="text-sm text-[#8C8278]">
                      {reviews[activeIndex].title}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-[#C4A882] text-[#C4A882]"
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute top-1/2 left-0 right-0 flex -translate-y-1/2 justify-between px-2 md:px-6">
            <button
              type="button"
              onClick={goPrev}
              className="flex size-10 items-center justify-center rounded-full border border-[#FAF8F5]/30 text-[#FAF8F5]/70 transition-colors hover:border-[#C4A882] hover:text-[#C4A882] md:size-12"
              aria-label="上一则评价"
            >
              <ChevronLeft className="size-5 md:size-6" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="flex size-10 items-center justify-center rounded-full border border-[#FAF8F5]/30 text-[#FAF8F5]/70 transition-colors hover:border-[#C4A882] hover:text-[#C4A882] md:size-12"
              aria-label="下一则评价"
            >
              <ChevronRight className="size-5 md:size-6" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-8 bg-[#C4A882]"
                  : "w-2 bg-[#FAF8F5]/30 hover:bg-[#FAF8F5]/50"
              }`}
              aria-label={`查看第 ${i + 1} 则评价`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
