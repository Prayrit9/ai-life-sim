"use client";

import { motion } from "framer-motion";

interface InsightValue {
  label: string;
  emoji: string;
  value: number;
  colorClass: string;
}

export default function InsightCards({
  insights,
}: {
  insights: { happiness: number; stress: number; health: number; wealthScore: number };
}) {
  const cards: InsightValue[] = [
    { label: "Wealth", emoji: "💰", value: insights.wealthScore, colorClass: "from-emerald-400 to-cyan-400" },
    { label: "Happiness", emoji: "😊", value: insights.happiness, colorClass: "from-fuchsia-400 to-pink-400" },
    { label: "Stress", emoji: "😵", value: insights.stress, colorClass: "from-orange-400 to-rose-500" },
    { label: "Health", emoji: "🏃", value: insights.health, colorClass: "from-sky-400 to-violet-400" },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => {
        const normalized = Math.max(0, Math.min(10, card.value));
        return (
          <motion.article
            key={card.label}
            className="glass rounded-3xl p-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.08 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-white/70">{card.label}</p>
              <span className="text-xl">{card.emoji}</span>
            </div>
            <p className="mt-2 text-2xl font-semibold">{normalized}/10</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={`h-full bg-gradient-to-r ${card.colorClass}`}
                initial={{ width: 0 }}
                animate={{ width: `${normalized * 10}%` }}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              />
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
