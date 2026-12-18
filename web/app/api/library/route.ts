import { NextResponse } from "next/server";

const demoItems = [
  { id: 1, title: "Resumo de Fotossíntese", type: "PDF", subject: "Biologia", topic: "Células", visibility: "Coletivo" },
  { id: 2, title: "Exercícios de Derivadas", type: "DOC", subject: "Matemática", topic: "Cálculo", visibility: "Private" },
  { id: 3, title: "Mapa de Portugal", type: "PDF", subject: "Geografia", topic: "Território", visibility: "Coletivo" },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase();
  const subject = searchParams.get("subject");
  const visibility = searchParams.get("visibility");
  const filtered = demoItems.filter((item) => {
    const matchesQuery = !query || `${item.title} ${item.subject} ${item.topic}`.toLowerCase().includes(query);
    const matchesSubject = !subject || subject === "Todas" || item.subject === subject;
    const matchesVisibility = !visibility || visibility === "Todas" || item.visibility === visibility;
    return matchesQuery && matchesSubject && matchesVisibility;
  });
  return NextResponse.json(filtered);
}
