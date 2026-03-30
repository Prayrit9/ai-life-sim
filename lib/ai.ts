export type CareerStatus =
  | "student"
  | "early-career"
  | "mid-career"
  | "senior"
  | "freelancer";

export type Goal = "wealth" | "startup" | "peace" | "abroad" | "family";

export interface SimulationInput {
  age: number;
  monthlyIncome: number;
  savingsRate: number;
  habits: {
    health: number;
    spending: number;
    productivity: number;
  };
  careerStatus: CareerStatus;
  goals: Goal[];
}

export interface TimelineEvent {
  year: number;
  event: string;
}

export interface SimulationScenario {
  title: string;
  impact: string;
}

export interface SimulationResult {
  timeline: TimelineEvent[];
  financial: {
    savings: string;
    missed_opportunity: string;
    advice: string;
  };
  insights: {
    happiness: number;
    stress: number;
    health: number;
  };
  scenarios: SimulationScenario[];
}

const GOAL_HINTS: Record<Goal, string> = {
  wealth: "build long-term wealth",
  startup: "launch a business",
  peace: "live with calm and balance",
  abroad: "move abroad for growth",
  family: "prioritize family stability",
};

function rupeeInLakhs(value: number): string {
  return `₹${(value / 100000).toFixed(1)}L`;
}

function clampScore(value: number): number {
  return Math.max(1, Math.min(10, Math.round(value)));
}

function deterministicSimulation(input: SimulationInput): SimulationResult {
  const currentYear = new Date().getFullYear();
  const yearlySave = input.monthlyIncome * (input.savingsRate / 100) * 12;
  const growthMultiplier = 1 + (input.habits.productivity - input.habits.spending) / 40;
  const baseSavings = yearlySave * 10 * Math.max(0.65, growthMultiplier);
  const missedOpportunity = yearlySave * (input.savingsRate < 20 ? 4.1 : 1.6);

  const moodBoost = input.goals.includes("peace") ? 1 : 0;
  const hustleBoost = input.goals.includes("wealth") || input.goals.includes("startup") ? 1 : 0;
  const relocationStress = input.goals.includes("abroad") ? 1 : 0;

  const happiness = clampScore(5 + input.habits.health / 3 + moodBoost + input.habits.productivity / 6);
  const stress = clampScore(5 + input.habits.spending / 4 + hustleBoost + relocationStress - input.habits.health / 4);
  const health = clampScore(5 + input.habits.health / 2 - input.habits.spending / 6);

  const goalLine = input.goals.length
    ? input.goals.map((goal) => GOAL_HINTS[goal]).join(", ")
    : "create a better life";

  const timeline: TimelineEvent[] = Array.from({ length: 10 }, (_, index) => {
    const year = currentYear + index;
    const incomeSpikeYear = 2 + Math.max(0, 3 - Math.floor(input.habits.productivity / 3));
    const burnoutYear = 3 + Math.floor((10 - input.habits.health) / 3);

    if (index === 0) {
      return {
        year,
        event: `You commit to ${input.savingsRate}% saving and begin planning to ${goalLine} 🎯`,
      };
    }

    if (index === incomeSpikeYear) {
      return {
        year,
        event: "A bold work decision pays off with a salary jump and fresh confidence 🚀",
      };
    }

    if (index === burnoutYear) {
      return {
        year,
        event: "Pressure builds fast; your body asks for a reset before burnout hits 😵",
      };
    }

    if (index === 7 && input.goals.includes("abroad")) {
      return {
        year,
        event: "You get a global opportunity and seriously consider relocating abroad ✈️",
      };
    }

    if (index === 8 && input.goals.includes("startup")) {
      return {
        year,
        event: "Weekend experiments evolve into a startup idea with real traction 💡",
      };
    }

    const flavor = [
      "You tighten your systems and small wins begin compounding 📈",
      "A mentor conversation shifts your career direction in a big way 🧭",
      "Your social circle upgrades, opening better opportunities 🤝",
      "A risky month tests your discipline, but you recover stronger ⚡",
      "You renegotiate priorities and protect what matters most ❤️",
    ];

    return {
      year,
      event: flavor[(index + input.age + input.habits.productivity) % flavor.length],
    };
  });

  const advice =
    input.savingsRate < 20
      ? "Raise savings by 10% and automate investing to avoid silent wealth leaks."
      : "Protect momentum by building a 6-month emergency buffer and investing consistently.";

  return {
    timeline,
    financial: {
      savings: rupeeInLakhs(baseSavings),
      missed_opportunity: rupeeInLakhs(missedOpportunity),
      advice,
    },
    insights: {
      happiness,
      stress,
      health,
    },
    scenarios: [
      {
        title: "Start Investing",
        impact: "Your wealth compounds and grows about 2x faster over the decade 🚀",
      },
      {
        title: "Switch Career",
        impact: "Short-term stress rises, but your earning curve steepens in 2 years 🔥",
      },
      {
        title: "Start a Business",
        impact: "Volatility increases, yet upside becomes massive if you stay disciplined 💼",
      },
    ],
  };
}

function extractJson(raw: string): string | null {
  const match = raw.match(/\{[\s\S]*\}/);
  return match ? match[0] : null;
}

function validateResult(result: unknown): result is SimulationResult {
  if (!result || typeof result !== "object") {
    return false;
  }
  const cast = result as SimulationResult;
  return (
    Array.isArray(cast.timeline) &&
    !!cast.financial &&
    typeof cast.financial.savings === "string" &&
    typeof cast.financial.missed_opportunity === "string" &&
    typeof cast.financial.advice === "string" &&
    !!cast.insights &&
    typeof cast.insights.happiness === "number" &&
    typeof cast.insights.stress === "number" &&
    typeof cast.insights.health === "number" &&
    Array.isArray(cast.scenarios)
  );
}

export async function generateSimulation(input: SimulationInput): Promise<SimulationResult> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return deterministicSimulation(input);
  }

  const system =
    "You are a playful but practical life simulation engine. Output strict JSON only with this schema: { timeline: [{year:number,event:string}], financial:{savings:string,missed_opportunity:string,advice:string}, insights:{happiness:number,stress:number,health:number}, scenarios:[{title:string,impact:string}] }. Timeline must have exactly 10 events and be dramatic but believable.";

  const user = `Simulate a 10-year future for this user profile:\n${JSON.stringify(input, null, 2)}`;

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        temperature: 0.9,
      }),
    });

    if (!response.ok) {
      return deterministicSimulation(input);
    }

    const data = (await response.json()) as {
      output_text?: string;
      output?: Array<{ content?: Array<{ text?: string }> }>;
    };

    const rawText =
      data.output_text ??
      data.output?.flatMap((item) => item.content ?? []).map((part) => part.text ?? "").join("\n") ??
      "";

    const json = extractJson(rawText);
    if (!json) {
      return deterministicSimulation(input);
    }

    const parsed = JSON.parse(json) as unknown;
    if (!validateResult(parsed)) {
      return deterministicSimulation(input);
    }

    return {
      ...parsed,
      timeline: parsed.timeline.slice(0, 10),
    };
  } catch {
    return deterministicSimulation(input);
  }
}
