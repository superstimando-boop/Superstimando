"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import BrandPanel from "../components/BrandPanel";

export default function RecoverPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (email.includes("@")) setSent(true);
  }

  return (
    <main className="auth-shell">
      <BrandPanel />
      <section className="auth-panel">
        <div className="auth-card">
          <h2>Recuperar acesso</h2>
          <p>Enviaremos um link seguro para o endereço associado à conta.</p>
          {sent ? (
            <div className="alert alert-success" role="status">
              Se a conta existir, recebeu um link de recuperação. O link expira em 30 minutos.
            </div>
          ) : (
            <form className="auth-form" onSubmit={submit}>
              <div className="field">
                <label htmlFor="email">E-mail ou telefone</label>
                <input id="email" type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@exemplo.com" />
              </div>
              <button className="primary-button" type="submit">Enviar recuperação</button>
            </form>
          )}
          <div className="auth-switch"><Link className="text-link" href="/login">Voltar ao login</Link></div>
        </div>
      </section>
    </main>
  );
}
