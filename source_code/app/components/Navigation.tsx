"use client";

import { useState, useEffect } from "react";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "系列", href: "#series" },
  { label: "故事", href: "#story" },
  { label: "可持续", href: "#sustainability" },
];

interface NavigationProps {
  onCartOpen: () => void;
}

export default function Navigation({ onCartOpen }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 flex h-16 w-full items-center justify-between px-4 transition-all duration-500 md:px-8 ${
          scrolled
            ? "border-b border-[#E8E2D9] bg-[#FAF8F5]/90 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav className="flex min-w-0 flex-1 items-center justify-start">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex size-10 items-center justify-center rounded-full text-[#8C8278] transition-colors hover:bg-[#F0EBE3] hover:text-[#2C2825] md:hidden"
            aria-label="打开菜单"
          >
            <Menu className="size-5" />
          </button>
          <div className="hidden gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative text-[#2C2825] transition-colors hover:text-[#2C2825]"
              >
                {item.label}
                <span
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#2C2825] transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden
                />
              </a>
            ))}
          </div>
        </nav>

        <div className="flex flex-shrink-0 flex-col items-center">
          <a
            href="#"
            className="font-[family-name:var(--font-serif)] text-2xl font-light tracking-[0.3em] text-[#2C2825]"
          >
            MOKU
          </a>
          <span className="font-[family-name:var(--font-cn)] text-xs text-[#2C2825]">
            木刻
          </span>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-1">
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full text-[#8C8278] transition-all duration-300 hover:scale-110 hover:bg-[#F0EBE3] hover:text-[#2C2825]"
            aria-label="搜索"
          >
            <Search className="size-5" />
          </button>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full text-[#8C8278] transition-all duration-300 hover:scale-110 hover:bg-[#F0EBE3] hover:text-[#2C2825]"
            aria-label="用户"
          >
            <User className="size-5" />
          </button>
          <button
            type="button"
            onClick={onCartOpen}
            className="flex size-10 items-center justify-center rounded-full text-[#8C8278] transition-all duration-300 hover:scale-110 hover:bg-[#F0EBE3] hover:text-[#2C2825]"
            aria-label="购物袋"
          >
            <ShoppingBag className="size-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-[#FAF8F5]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full text-[#8C8278] transition-colors hover:bg-[#F0EBE3] hover:text-[#2C2825]"
              aria-label="关闭菜单"
            >
              <X className="size-6" />
            </button>
            <nav className="flex flex-col items-center justify-center gap-8 pt-24">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-light text-[#2C2825]"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.05 * i,
                  }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
