import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  if (!/^\d{6}$/.test(body.code ?? "")) {
    return NextResponse.json({ error: "Codigo invalido" }, { status: 400 });
  }
  return NextResponse.json({ authenticated: true, sessionId: "demo-session" });
}
