"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const screens = [
  {
    url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
    label: "首页",
    overlayTitle: "MOKU",
    overlaySubtitle: "为你推荐",
  },
  {
    url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
    label: "商品详情",
    overlayTitle: "转角沙发",
    overlaySubtitle: "¥ 12,800",
  },
  {
    url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
    label: "AR预览",
    overlayTitle: "AR 预览",
    overlaySubtitle: "点击放置",
  },
  {
    url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
    label: "购物车",
    overlayTitle: "购物车",
    overlaySubtitle: "2 件商品",
  },
  {
    url: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80",
    label: "个人中心",
    overlayTitle: "我的",
    overlaySubtitle: "MOKU 会员",
  },
];

export default function AppPreview() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging || !scrollRef.current) return;
      e.preventDefault();
      const x = e.pageX - scrollRef.current.offsetLeft;
      const walk = (x - startX.current) * 1.5;
      scrollRef.current.scrollLeft = scrollLeft.current - walk;
    },
    [isDragging]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <section className="paper-texture bg-[#F0EBE3] py-[120px]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <span className="mb-4 block text-xs font-medium uppercase tracking-[0.25em] text-[#C4A882]">
            界面预览
          </span>
          <h2 className="font-[family-name:var(--font-serif)] text-4xl font-light text-[#2C2825] md:text-5xl">
            优雅，从每一次触碰开始
          </h2>
        </motion.div>

        <div
          ref={scrollRef}
          className="scrollbar-hide flex gap-8 overflow-x-auto pb-8"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          style={{ cursor: isDragging ? "grabbing" : "grab", userSelect: isDragging ? "none" : "auto" }}
        >
          {screens.map((screen, i) => (
            <motion.div
              key={screen.label}
              className="flex min-w-[240px] flex-shrink-0 flex-col items-center gap-4"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              }}
            >
              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-[#2C2825]">
                <div className="relative aspect-[9/19.5] w-[224px]">
                  <Image
                    src={screen.url}
                    alt={screen.label}
                    fill
                    unoptimized
                    className="img-warm object-cover"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/30 to-transparent px-5 pb-6 pt-3">
                    <span className="text-[10px] font-medium text-white/90">9:41</span>
                    <div className="flex items-center gap-1">
                      <span className="block h-[3px] w-[3px] rounded-full bg-white/80" />
                      <span className="block h-[3px] w-[3px] rounded-full bg-white/80" />
                      <span className="block h-[3px] w-[3px] rounded-full bg-white/80" />
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent px-4 pb-4 pt-8">
                    <p className="text-[11px] font-semibold text-white">{screen.overlayTitle}</p>
                    <p className="text-[9px] text-white/70">{screen.overlaySubtitle}</p>
                  </div>
                </div>
              </div>
              <span className="text-sm font-medium text-[#2C2825]">
                {screen.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
