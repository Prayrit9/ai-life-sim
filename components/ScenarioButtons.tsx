"use client";

import { motion } from "framer-motion";
import type { SimulationScenario } from "@/lib/ai";

export default function ScenarioButtons({
  scenarios,
  active,
  onSelect,
}: {
  scenarios: SimulationScenario[];
  active: string;
  onSelect: (title: string) => void;
}) {
  return (
    <section className="glass rounded-3xl p-6 sm:p-8">
      <h2 className="font-[family-name:var(--font-syne)] text-2xl">Alternate Scenarios</h2>
      <p className="mt-2 text-sm text-white/75">
        Click a future to rewrite your timeline instantly.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {scenarios.map((scenario, index) => {
          const selected = active === scenario.title;
          return (
            <motion.button
              key={scenario.title}
              type="button"
              onClick={() => onSelect(scenario.title)}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                selected
                  ? "border-fuchsia-300 bg-fuchsia-500/20"
                  : "border-white/15 bg-white/5 hover:border-sky-200/70"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <p className="font-semibold">What if I {scenario.title.toLowerCase()}?</p>
              <p className="mt-2 text-sm text-white/80">{scenario.impact}</p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
