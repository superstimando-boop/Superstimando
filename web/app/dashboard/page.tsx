"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const [name, setName] = useState("Membro");

  useEffect(() => {
    const stored = sessionStorage.getItem("saber-user");
    if (!stored) router.replace("/login");
    else setName(stored.includes("@") ? stored.split("@")[0] : stored);
  }, [router]);

  function logout() {
    sessionStorage.removeItem("saber-user");
    router.push("/login");
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <div className="brand-mark">S+</div>
          <span>SABER+</span>
        </div>
        <button className="avatar" onClick={logout} title="Terminar sessão">
          {name.slice(0, 2).toUpperCase()}
        </button>
      </header>
      <section className="dashboard-main">
        <h1>Olá, {name}</h1>
        <p>O que deseja fazer hoje?</p>
        <div className="feature-grid">
          <Link className="feature-card" href="/library"><article><div className="feature-icon">B</div><h3>Biblioteca</h3><p>Organize conteúdos por cadeira, tema e projeto.</p></article></Link>
          <article className="feature-card"><div className="feature-icon">P</div><h3>Projetos</h3><p>Continue os seus projetos pessoais e coletivos.</p></article>
          <article className="feature-card"><div className="feature-icon">E</div><h3>Aprendizagem</h3><p>Participe em exercícios, jogos e debates.</p></article>
        </div>
      </section>
    </main>
  );
}
