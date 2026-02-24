"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockItems = [
  {
    id: "1",
    name: "MOKU 木制转角沙发",
    color: "胡桃木色 / 棉麻坐垫",
    price: 12800,
    qty: 1,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80",
  },
  {
    id: "2",
    name: "MOKU 原木茶几",
    color: "樱桃木 / 圆形台面",
    price: 3200,
    qty: 1,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=200&q=80",
  },
];

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const [items, setItems] = useState(mockItems);

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: Math.max(0, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-[#2C2825]/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
            }}
          >
            <div className="flex items-center justify-between border-b border-[#E8E2D9] px-6 py-5">
              <h2 className="font-[family-name:var(--font-serif)] text-xl font-light text-[#2C2825]">
                购物袋 ({items.reduce((s, i) => s + i.qty, 0)})
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="flex size-10 items-center justify-center rounded-full text-[#8C8278] transition-colors hover:bg-[#F0EBE3] hover:text-[#2C2825]"
                aria-label="关闭"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="space-y-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4"
                  >
                    <div className="relative size-20 flex-shrink-0 overflow-hidden rounded-xl bg-[#F0EBE3]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        unoptimized
                        className="img-warm object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#2C2825]">{item.name}</p>
                      <p className="text-sm text-[#8C8278]">{item.color}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            className="flex size-8 items-center justify-center rounded-full border border-[#E8E2D9] text-[#2C2825] transition-colors hover:bg-[#F0EBE3]"
                          >
                            <Minus className="size-4" />
                          </button>
                          <span className="w-6 text-center text-sm">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="flex size-8 items-center justify-center rounded-full border border-[#E8E2D9] text-[#2C2825] transition-colors hover:bg-[#F0EBE3]"
                          >
                            <Plus className="size-4" />
                          </button>
                        </div>
                        <span className="font-medium text-[#2C2825]">
                          ¥{item.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#E8E2D9] bg-[#FAF8F5] px-6 py-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#8C8278]">小计</span>
                <span className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#2C2825]">
                  ¥{subtotal.toLocaleString()}
                </span>
              </div>
              <p className="text-center text-xs text-[#C4A882]">
                订单满 ¥5,000 免运费
              </p>
              <button
                type="button"
                className="w-full rounded-full bg-[#2C2825] py-3.5 font-medium text-[#FAF8F5] transition-all duration-300 hover:bg-[#C4A882] hover:text-[#2C2825] active:scale-[0.98]"
              >
                结算 · ¥{subtotal.toLocaleString()}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="block w-full rounded-full border border-[#E8E2D9] py-3 text-center text-sm text-[#8C8278] transition-colors hover:border-[#C4A882] hover:text-[#C4A882]"
              >
                继续浏览
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
