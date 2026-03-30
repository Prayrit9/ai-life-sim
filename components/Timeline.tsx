"use client";

import { motion } from "framer-motion";
import type { TimelineEvent } from "@/lib/ai";

export default function Timeline({ timeline }: { timeline: TimelineEvent[] }) {
  return (
    <section className="glass rounded-3xl p-6 sm:p-8">
      <h2 className="font-[family-name:var(--font-syne)] text-2xl">10-Year Timeline</h2>
      <div className="relative mt-6 border-l border-white/20 pl-6">
        {timeline.map((item, index) => (
          <motion.article
            key={`${item.year}-${index}`}
            className="relative mb-6 rounded-2xl border border-white/15 bg-white/6 p-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <span className="absolute -left-[34px] top-4 h-3 w-3 rounded-full bg-fuchsia-400 shadow-[0_0_14px_rgba(255,74,216,0.9)]" />
            <p className="text-sm text-sky-200">{item.year}</p>
            <p className="mt-1 text-white/95">{item.event}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
