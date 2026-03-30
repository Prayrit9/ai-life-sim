"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Loader from "@/components/Loader";
import type { CareerStatus, Goal, SimulationInput, SimulationResult } from "@/lib/ai";

const goalOptions: { label: string; value: Goal }[] = [
  { label: "Wealth", value: "wealth" },
  { label: "Startup", value: "startup" },
  { label: "Peace", value: "peace" },
  { label: "Move Abroad", value: "abroad" },
  { label: "Family", value: "family" },
];

const careers: { label: string; value: CareerStatus }[] = [
  { label: "Student", value: "student" },
  { label: "Early Career", value: "early-career" },
  { label: "Mid Career", value: "mid-career" },
  { label: "Senior", value: "senior" },
  { label: "Freelancer", value: "freelancer" },
];

function HabitToggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm text-white/80">{label}</p>
      <div className="grid grid-cols-5 gap-2">
        {[2, 4, 6, 8, 10].map((score) => (
          <button
            key={score}
            type="button"
            onClick={() => onChange(score)}
            className={`rounded-xl border px-2 py-2 text-sm transition ${
              value === score
                ? "border-fuchsia-300 bg-fuchsia-400/25"
                : "border-white/15 bg-white/5 hover:border-sky-300/70"
            }`}
          >
            {score}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function InputForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<SimulationInput>({
    age: 25,
    monthlyIncome: 80000,
    savingsRate: 20,
    habits: {
      health: 6,
      spending: 6,
      productivity: 6,
    },
    careerStatus: "early-career",
    goals: ["wealth"],
  });

  const toggleGoal = (goal: Goal) => {
    setForm((prev) => {
      const hasGoal = prev.goals.includes(goal);
      if (hasGoal) {
        return {
          ...prev,
          goals: prev.goals.filter((item) => item !== goal),
        };
      }
      return {
        ...prev,
        goals: [...prev.goals, goal],
      };
    });
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Simulation request failed");
      }

      const data = (await response.json()) as SimulationResult;
      sessionStorage.setItem("aiLifeInput", JSON.stringify(form));
      sessionStorage.setItem("aiLifeResult", JSON.stringify(data));
      router.push("/results");
    } catch {
      setError("Could not generate your timeline. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Loader show={loading} />

      <motion.form
        onSubmit={submit}
        className="glass mx-auto w-full max-w-4xl rounded-3xl p-6 sm:p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-[family-name:var(--font-syne)] text-3xl">Build Your Future Profile</h1>
        <p className="mt-2 text-white/75">Tune your lifestyle and watch your next 10 years unfold.</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="rounded-2xl border border-white/15 bg-white/5 p-4">
            <span className="text-sm text-white/80">Age: {form.age}</span>
            <input
              className="mt-3 w-full accent-fuchsia-400"
              type="range"
              min={18}
              max={60}
              value={form.age}
              onChange={(event) => setForm((prev) => ({ ...prev, age: Number(event.target.value) }))}
            />
          </label>

          <label className="rounded-2xl border border-white/15 bg-white/5 p-4">
            <span className="text-sm text-white/80">Monthly Income: ₹{form.monthlyIncome.toLocaleString("en-IN")}</span>
            <input
              className="mt-3 w-full accent-sky-400"
              type="range"
              min={20000}
              max={500000}
              step={5000}
              value={form.monthlyIncome}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, monthlyIncome: Number(event.target.value) }))
              }
            />
          </label>

          <label className="rounded-2xl border border-white/15 bg-white/5 p-4 sm:col-span-2">
            <span className="text-sm text-white/80">Savings Habit: {form.savingsRate}%</span>
            <input
              className="mt-3 w-full accent-violet-400"
              type="range"
              min={0}
              max={70}
              value={form.savingsRate}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, savingsRate: Number(event.target.value) }))
              }
            />
          </label>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <HabitToggle
            label="Health Habit"
            value={form.habits.health}
            onChange={(value) => setForm((prev) => ({ ...prev, habits: { ...prev.habits, health: value } }))}
          />
          <HabitToggle
            label="Spending Discipline"
            value={form.habits.spending}
            onChange={(value) => setForm((prev) => ({ ...prev, habits: { ...prev.habits, spending: value } }))}
          />
          <HabitToggle
            label="Productivity Habit"
            value={form.habits.productivity}
            onChange={(value) =>
              setForm((prev) => ({ ...prev, habits: { ...prev.habits, productivity: value } }))
            }
          />

          <label className="rounded-2xl border border-white/15 bg-white/5 p-4">
            <span className="text-sm text-white/80">Career Status</span>
            <select
              className="mt-3 w-full rounded-xl border border-white/20 bg-[#14102e] p-2"
              value={form.careerStatus}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, careerStatus: event.target.value as CareerStatus }))
              }
            >
              {careers.map((career) => (
                <option key={career.value} value={career.value}>
                  {career.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-sm text-white/80">Your Goals</p>
          <div className="flex flex-wrap gap-2">
            {goalOptions.map((goal) => {
              const active = form.goals.includes(goal.value);
              return (
                <button
                  key={goal.value}
                  type="button"
                  onClick={() => toggleGoal(goal.value)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    active
                      ? "border-sky-200 bg-sky-400/20"
                      : "border-white/20 bg-white/5 hover:border-fuchsia-200"
                  }`}
                >
                  {goal.label}
                </button>
              );
            })}
          </div>
        </div>

        {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}

        <motion.button
          type="submit"
          whileTap={{ scale: 0.98 }}
          whileHover={{ scale: 1.02 }}
          className="mt-8 inline-flex rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500 px-6 py-3 font-semibold text-white"
        >
          Simulate My Next 10 Years
        </motion.button>
      </motion.form>
    </>
  );
}
