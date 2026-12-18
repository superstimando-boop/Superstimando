import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.code || !body.serial || typeof body.password !== "string" || body.password.length < 10) {
    return NextResponse.json({ error: "Convite ou senha invalida" }, { status: 400 });
  }
  return NextResponse.json({ activated: true, accountId: "demo-member" });
}
