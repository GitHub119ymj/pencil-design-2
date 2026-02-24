"use client";

import {
  Instagram,
  MapPin,
  MessageSquare,
  Heart,
  Apple,
  Play,
} from "lucide-react";
import { motion } from "framer-motion";

const exploreLinks = [
  { label: "全部系列", href: "#" },
  { label: "新品上架", href: "#" },
  { label: "畅销产品", href: "#" },
  { label: "限量合作", href: "#" },
];

const serviceLinks = [
  { label: "配送说明", href: "#" },
  { label: "退换政策", href: "#" },
  { label: "保养指南", href: "#" },
  { label: "联系我们", href: "#" },
];

const socialIcons = [
  { icon: Instagram, label: "Instagram" },
  { icon: MapPin, label: "Pinterest" },
  { icon: MessageSquare, label: "WeChat" },
  { icon: Heart, label: "小红书" },
];

export default function Footer() {
  const columns = [
    {
      content: (
        <div className="space-y-4">
          <div>
            <a
              href="#"
              className="font-[family-name:var(--font-serif)] text-3xl font-light tracking-[0.2em] text-[#FAF8F5]"
            >
              MOKU
            </a>
            <p className="mt-2 font-[family-name:var(--font-cn)] text-sm text-[#FAF8F5]/70">
              自然之美，日用之道
            </p>
          </div>
          <div className="flex gap-4">
            {socialIcons.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                className="flex size-10 items-center justify-center rounded-full border border-[#FAF8F5]/20 text-[#FAF8F5]/60 transition-all duration-300 hover:scale-110 hover:opacity-100"
                aria-label={label}
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "探索",
      links: exploreLinks,
    },
    {
      title: "服务",
      links: serviceLinks,
    },
    {
      title: "下载 App",
      content: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium uppercase tracking-wider text-[#FAF8F5]">
            下载 App
          </h3>
          <div className="flex flex-col gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-lg border border-[#FAF8F5]/30 px-4 py-2 text-[#FAF8F5] transition-colors duration-300 hover:border-[#C4A882] hover:text-[#C4A882]"
          >
            <Apple className="size-5" />
            App Store
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-lg border border-[#FAF8F5]/30 px-4 py-2 text-[#FAF8F5] transition-colors duration-300 hover:border-[#C4A882] hover:text-[#C4A882]"
          >
            <Play className="size-5" />
            Google Play
          </a>
          </div>
        </div>
      ),
    },
  ];

  return (
    <footer className="w-full bg-[#2C2825] py-[80px] px-4 md:px-[80px]">
      <motion.div
        className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      >
        {columns.map((col, i) => (
          <motion.div
            key={col.title ?? "logo"}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            {col.content ?? (
              <div>
                <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-[#FAF8F5]">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links?.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[#FAF8F5]/60 transition-colors duration-300 hover:text-[#C4A882]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      <div className="mx-auto mt-16 max-w-7xl border-t border-[#FAF8F5]/10 pt-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-[#FAF8F5]/50">
            © 2026 MOKU. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-[#FAF8F5]/50">
            <a
              href="#"
              className="transition-colors duration-300 hover:text-[#C4A882]"
            >
              隐私政策
            </a>
            <span>·</span>
            <a
              href="#"
              className="transition-colors duration-300 hover:text-[#C4A882]"
            >
              使用条款
            </a>
            <span>·</span>
            <a
              href="#"
              className="transition-colors duration-300 hover:text-[#C4A882]"
            >
              Cookie 设置
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
