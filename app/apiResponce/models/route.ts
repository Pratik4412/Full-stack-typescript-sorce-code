import type { NextRequest } from "next/server";
import models from "../../../data/models.json";

export async function GET(req: NextRequest) {
  // simulate latency
  await new Promise((r) => setTimeout(r, 300));
  return new Response(JSON.stringify(models), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
