import type { NextRequest } from "next/server";
import templates from "../../../data/templates.json";

export async function GET(req: NextRequest) {
  await new Promise((r) => setTimeout(r, 300));
  return new Response(JSON.stringify(templates), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
