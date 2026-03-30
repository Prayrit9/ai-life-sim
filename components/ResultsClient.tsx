"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import InsightCards from "@/components/InsightCards";
import ScenarioButtons from "@/components/ScenarioButtons";
import Timeline from "@/components/Timeline";
import type { SimulationResult } from "@/lib/ai";

const SCENARIO_EFFECTS: Record<
  string,
  { wealthFactor: number; stressDelta: number; happinessDelta: number; healthDelta: number; suffix: string }
> = {
  "Start Investing": {
    wealthFactor: 1.95,
    stressDelta: -1,
    happinessDelta: 1,
    healthDelta: 0,
    suffix: "Portfolio discipline turns small monthly moves into long-term leverage.",
  },
  "Switch Career": {
    wealthFactor: 1.55,
    stressDelta: 1,
    happinessDelta: 1,
    healthDelta: -1,
    suffix: "A temporary chaos phase pays off with stronger career momentum.",
  },
  "Start a Business": {
    wealthFactor: 2.4,
    stressDelta: 2,
    happinessDelta: 2,
    healthDelta: -2,
    suffix: "Big swings arrive, but upside and purpose both increase dramatically.",
  },
};

function toLakhs(value: number): string {
  return `₹${(value / 100000).toFixed(1)}L`;
}

function fromLakhs(value: string): number {
  const numeric = Number(value.replace(/[^\d.]/g, ""));
  if (!Number.isFinite(numeric)) {
    return 0;
  }
  return value.includes("L") ? numeric * 100000 : numeric;
}

function clamp(value: number): number {
  return Math.max(1, Math.min(10, Math.round(value)));
}

function getStoredResult(): SimulationResult | null {
  try {
    const stored = sessionStorage.getItem("aiLifeResult");
    return stored ? (JSON.parse(stored) as SimulationResult) : null;
  } catch {
    return null;
  }
}

export default function ResultsClient() {
  const router = useRouter();
  const [activeScenario, setActiveScenario] = useState("Base Path");
  const [result] = useState<SimulationResult | null>(getStoredResult);

  const derived = useMemo(() => {
    if (!result) {
      return null;
    }

    if (activeScenario === "Base Path") {
      return {
        timeline: result.timeline,
        financial: result.financial,
        insights: {
          ...result.insights,
          wealthScore: clamp((fromLakhs(result.financial.savings) / 1200000) * 10),
        },
        note: "Baseline projection based on your current habits.",
      };
    }

    const effect = SCENARIO_EFFECTS[activeScenario] ?? SCENARIO_EFFECTS["Start Investing"];
    const savings = fromLakhs(result.financial.savings) * effect.wealthFactor;
    const missed = fromLakhs(result.financial.missed_opportunity) * Math.max(0.2, 1.25 - effect.wealthFactor / 2);

    return {
      timeline: result.timeline.map((entry, index) => {
        if (index === 2 || index === 6) {
          return {
            ...entry,
            event: `${entry.event} ${index === 2 ? "|" : "->"} ${effect.suffix}`,
          };
        }
        return entry;
      }),
      financial: {
        savings: toLakhs(savings),
        missed_opportunity: toLakhs(missed),
        advice:
          activeScenario === "Start a Business"
            ? "Build a runway before going all in. Volatility is high, but upside is huge."
            : activeScenario === "Switch Career"
              ? "Upskill aggressively for 6 months to convert stress into salary growth."
              : "Automate monthly investing and increase exposure gradually.",
      },
      insights: {
        happiness: clamp(result.insights.happiness + effect.happinessDelta),
        stress: clamp(result.insights.stress + effect.stressDelta),
        health: clamp(result.insights.health + effect.healthDelta),
        wealthScore: clamp((savings / 1200000) * 10),
      },
      note: effect.suffix,
    };
  }, [activeScenario, result]);

  if (!result || !derived) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="glass max-w-xl rounded-3xl p-8 text-center">
          <h1 className="font-[family-name:var(--font-syne)] text-3xl">No simulation found</h1>
          <p className="mt-3 text-white/75">Start your simulation first and your timeline will appear here.</p>
          <button
            type="button"
            onClick={() => router.push("/simulate")}
            className="mt-6 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-sky-500 px-5 py-2 font-medium"
          >
            Go to Simulation
          </button>
        </div>
      </main>
    );
  }

  const compareWealthBase = fromLakhs(result.financial.savings);
  const compareWealthScenario = fromLakhs(derived.financial.savings);

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-10">
      <motion.section
        className="glass rounded-3xl p-6 sm:p-8"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl">Your Future Simulation</h1>
        <p className="mt-3 text-white/80">
          Active timeline: <span className="font-semibold text-fuchsia-200">{activeScenario}</span>
        </p>
        <p className="mt-2 text-sm text-white/70">{derived.note}</p>
      </motion.section>

      <div className="mt-5">
        <ScenarioButtons
          scenarios={[
            ...result.scenarios,
            { title: "Base Path", impact: "Your current behavior remains mostly unchanged." },
          ]}
          active={activeScenario}
          onSelect={setActiveScenario}
        />
      </div>

      <div className="mt-5">
        <InsightCards insights={derived.insights} />
      </div>

      <section className="mt-5 grid gap-5 lg:grid-cols-2">
        <article className="glass rounded-3xl p-6">
          <h2 className="font-[family-name:var(--font-syne)] text-2xl">Financial Projection</h2>
          <p className="mt-4 text-white/80">
            Estimated Savings: <span className="font-semibold">{derived.financial.savings}</span>
          </p>
          <p className="mt-2 text-white/80">
            Missed Opportunity: <span className="font-semibold">{derived.financial.missed_opportunity}</span>
          </p>
          <p className="mt-4 rounded-2xl border border-white/15 bg-white/6 p-4 text-sm text-white/85">
            {derived.financial.advice}
          </p>

          <div className="mt-5 rounded-2xl border border-white/15 bg-white/6 p-4">
            <p className="text-sm text-white/70">Compare futures</p>
            <p className="mt-2 text-sm text-white/85">
              Base Wealth: {toLakhs(compareWealthBase)} | Scenario Wealth: {toLakhs(compareWealthScenario)}
            </p>
            <p className="mt-2 text-sm text-sky-200">Delta: {toLakhs(compareWealthScenario - compareWealthBase)}</p>
          </div>
        </article>

        <Timeline timeline={derived.timeline} />
      </section>
    </main>
  );
}
