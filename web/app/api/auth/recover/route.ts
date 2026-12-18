import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.identifier) {
    return NextResponse.json({ error: "Identificador obrigatorio" }, { status: 400 });
  }
  return NextResponse.json({ accepted: true });
}
