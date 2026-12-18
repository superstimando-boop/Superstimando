"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

type ContentItem = {
  id: number;
  title: string;
  type: string;
  subject: string;
  topic: string;
  visibility: "Private" | "Coletivo";
  date: string;
};

const initialItems: ContentItem[] = [
  { id: 1, title: "Resumo de Fotossíntese", type: "PDF", subject: "Biologia", topic: "Células", visibility: "Coletivo", date: "18 Dez 2026" },
  { id: 2, title: "Exercícios de Derivadas", type: "DOC", subject: "Matemática", topic: "Cálculo", visibility: "Private", date: "17 Dez 2026" },
  { id: 3, title: "Mapa de Portugal", type: "PDF", subject: "Geografia", topic: "Território", visibility: "Coletivo", date: "15 Dez 2026" },
];

export default function LibraryPage() {
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("Todas");
  const [visibility, setVisibility] = useState("Todas");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleItems = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    return items.filter((item) => {
      const matchesSearch = !normalized || `${item.title} ${item.subject} ${item.topic}`.toLowerCase().includes(normalized);
      const matchesSubject = subject === "Todas" || item.subject === subject;
      const matchesVisibility = visibility === "Todas" || item.visibility === visibility;
      return matchesSearch && matchesSubject && matchesVisibility;
    });
  }, [items, query, subject, visibility]);

  function addContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title") || "").trim();
    if (!title) return;
    setItems((current) => [{
      id: Date.now(),
      title,
      type: "DOC",
      subject: String(data.get("subject")),
      topic: String(data.get("topic")),
      visibility: data.get("visibility") === "Coletivo" ? "Coletivo" : "Private",
      date: "Hoje",
    }, ...current]);
    setUploadOpen(false);
    setNotice("Conteúdo carregado e aguardando validação.");
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <Link className="dashboard-brand" href="/dashboard" style={{ textDecoration: "none" }}>
          <div className="brand-mark">S+</div>
          <span>SABER+</span>
        </Link>
        <nav aria-label="Navegação principal">
          <Link href="/dashboard">Início</Link>
          <Link className="active" href="/library">Biblioteca</Link>
          <Link href="/dashboard">Projetos</Link>
        </nav>
        <div className="header-spacer" />
        <button className="avatar" title="Perfil">ME</button>
      </header>

      <section className="library-main">
        <div className="library-heading">
          <div><h1>Biblioteca</h1><p>Encontre e organize os seus materiais de estudo.</p></div>
          <button className="primary-button" style={{ width: 170 }} onClick={() => setUploadOpen(true)}>Carregar conteúdo</button>
        </div>

        {notice && <div className="alert alert-success" role="status" style={{ marginBottom: 16 }}>{notice}</div>}

        <div className="search-row">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar conteúdos, cadeiras ou temas" aria-label="Pesquisar" />
          <select value={subject} onChange={(event) => setSubject(event.target.value)} aria-label="Cadeira">
            <option>Todas</option><option>Biologia</option><option>Matemática</option><option>Geografia</option>
          </select>
          <select value={visibility} onChange={(event) => setVisibility(event.target.value)} aria-label="Visibilidade">
            <option>Todas</option><option>Private</option><option>Coletivo</option>
          </select>
        </div>

        <div className="content-grid">
          {visibleItems.map((item) => (
            <article className="content-card" key={item.id}>
              <div className="content-card-top">
                <div className="file-icon">{item.type}</div>
                <span className={`visibility ${item.visibility === "Coletivo" ? "collective" : ""}`}>{item.visibility}</span>
              </div>
              <h3>{item.title}</h3>
              <div className="content-meta">{item.subject} · {item.topic}<br />Atualizado em {item.date}</div>
              <div className="content-actions"><button type="button">Abrir</button><button type="button">Opções</button></div>
            </article>
          ))}
          {!visibleItems.length && <div className="empty-state">Nenhum conteúdo corresponde aos filtros selecionados.</div>}
        </div>
      </section>

      {uploadOpen && (
        <div className="upload-overlay" role="dialog" aria-modal="true" aria-labelledby="upload-title">
          <form className="upload-dialog" onSubmit={addContent}>
            <h2 id="upload-title">Carregar conteúdo</h2>
            <div className="upload-grid">
              <div className="field wide"><label htmlFor="upload-file">Ficheiro</label><input id="upload-file" name="file" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx" /></div>
              <div className="field wide"><label htmlFor="title">Título</label><input id="title" name="title" required placeholder="Nome do conteúdo" /></div>
              <div className="field"><label htmlFor="subject">Cadeira</label><select id="subject" name="subject"><option>Matemática</option><option>Biologia</option><option>Geografia</option></select></div>
              <div className="field"><label htmlFor="topic">Tema</label><input id="topic" name="topic" required placeholder="Ex.: Cálculo" /></div>
              <div className="field wide"><label htmlFor="visibility">Visibilidade</label><select id="visibility" name="visibility"><option>Private</option><option>Coletivo</option></select></div>
            </div>
            <div className="dialog-actions"><button className="secondary-button" type="button" onClick={() => setUploadOpen(false)}>Cancelar</button><button className="primary-button" type="submit">Carregar</button></div>
          </form>
        </div>
      )}
    </main>
  );
}
