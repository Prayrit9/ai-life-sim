import { NextResponse } from "next/server";
import { generateSimulation, type SimulationInput } from "@/lib/ai";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SimulationInput>;

    if (
      typeof body.age !== "number" ||
      typeof body.monthlyIncome !== "number" ||
      typeof body.savingsRate !== "number" ||
      !body.habits ||
      typeof body.habits.health !== "number" ||
      typeof body.habits.spending !== "number" ||
      typeof body.habits.productivity !== "number" ||
      typeof body.careerStatus !== "string" ||
      !Array.isArray(body.goals)
    ) {
      return NextResponse.json({ error: "Invalid input payload" }, { status: 400 });
    }

    const result = await generateSimulation(body as SimulationInput);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Simulation failed" }, { status: 500 });
  }
}
