import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.identifier || typeof body.password !== "string" || body.password.length < 8) {
    return NextResponse.json({ error: "Credenciais invalidas" }, { status: 400 });
  }
  return NextResponse.json({ requiresTwoFactor: true, challengeId: "demo-challenge" });
}
