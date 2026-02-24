"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

export default function BrandStory() {
  const { scrollYProgress } = useScroll();
  const row1ImageY = useTransform(scrollYProgress, [0.15, 0.35], [40, -20]);
  const row2ImageY = useTransform(scrollYProgress, [0.45, 0.65], [40, -20]);

  return (
    <section className="paper-texture py-[120px]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-[80px]">
        <div className="flex flex-col gap-[100px]">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-16">
            <motion.div
              className="relative overflow-hidden rounded-2xl md:order-1 md:w-[60%]"
              style={{ y: row1ImageY }}
            >
              <div className="relative aspect-[4/3] w-full">
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1728379891769-5429538b17fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDEyMzJ8&ixlib=rb-4.1.0&q=80&w=1080"
                    alt=""
                    fill
                    unoptimized
                    className="img-warm object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              className="flex flex-col gap-4 md:order-2 md:w-[40%]"
              initial={fadeInUp.initial}
              whileInView={fadeInUp.animate}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ ...fadeInUp.transition, delay: 0.1 }}
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#C4A882]">
                我们的故事
              </span>
              <h2 className="whitespace-pre-line font-[family-name:var(--font-serif)] text-3xl font-light leading-tight text-[#2C2825] md:text-4xl">
                源于自然{"\n"}忠于手作
              </h2>
              <p className="text-[#8C8278]">
                MOKU 木刻诞生于对天然材质的敬畏与手工艺的执念。每一件家具都经过匠人的精心雕琢，将木材的纹理与温度完整保留，让日常使用成为与自然对话的过程。
              </p>
            </motion.div>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-16">
            <motion.div
              className="flex flex-col gap-4 md:order-1 md:w-[40%]"
              initial={fadeInUp.initial}
              whileInView={fadeInUp.animate}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ ...fadeInUp.transition, delay: 0.1 }}
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#7B8E72]">
                可持续承诺
              </span>
              <h2 className="whitespace-pre-line font-[family-name:var(--font-serif)] text-3xl font-light leading-tight text-[#2C2825] md:text-4xl">
                每一件家具{"\n"}都是对地球的温柔
              </h2>
              <p className="text-[#8C8278]">
                我们选用 FSC 认证木材，采用可回收包装，并与在地社区合作，让每一件作品都负起对未来的责任。
              </p>
              <a
                href="#"
                className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#7B8E72] transition-colors hover:text-[#A67B5B]"
              >
                了解更多 →
              </a>
            </motion.div>
            <motion.div
              className="relative overflow-hidden rounded-2xl md:order-2 md:w-[60%]"
              style={{ y: row2ImageY }}
            >
              <div className="relative aspect-[4/3] w-full">
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1743385200721-ba418b82a1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzE5NDEyNTN8&ixlib=rb-4.1.0&q=80&w=1080"
                    alt=""
                    fill
                    unoptimized
                    className="img-warm object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
