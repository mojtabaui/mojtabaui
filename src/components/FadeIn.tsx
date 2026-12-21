"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode, useEffect, useRef } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export default function FadeIn({ children, delay = 0, y = 28, className = "" }: Props) {
  // با «کاهش حرکت» محتوا از اول دیده می‌شه؛ هیچ‌وقت پنهانش نمی‌کنیم
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // سرور از «کاهش حرکت» خبر نداره و همین div رو با opacity: 0 می‌فرسته؛ موقع
  // hydration ری‌اکت استایلِ سرور رو دست نمی‌زنه، پس اگه خودمون پاکش نکنیم
  // محتوا روی گوشی‌ای که «کاهش حرکت» روشنه برای همیشه نامرئی می‌مونه.
  useEffect(() => {
    if (!reduce || !ref.current) return;
    ref.current.style.opacity = "";
    ref.current.style.transform = "";
  }, [reduce]);
  if (reduce) return <div ref={ref} className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
