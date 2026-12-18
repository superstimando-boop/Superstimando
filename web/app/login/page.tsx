"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import BrandPanel from "../components/BrandPanel";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!email || password.length < 8) {
      setError("Introduza o e-mail e uma senha com pelo menos 8 caracteres.");
      return;
    }
    sessionStorage.setItem("saber-user", email);
    router.push("/two-factor");
  }

  return (
    <main className="auth-shell">
      <BrandPanel />
      <section className="auth-panel">
        <div className="auth-card">
          <h2>Bem-vindo de volta</h2>
          <p>Entre na sua conta para continuar a aprender.</p>
          <form className="auth-form" onSubmit={submit}>
            {error && <div className="alert alert-error" role="alert">{error}</div>}
            <div className="field">
              <label htmlFor="email">E-mail ou telefone</label>
              <input id="email" type="text" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@exemplo.com" />
            </div>
            <div className="field">
              <div className="field-row">
                <label htmlFor="password">Senha</label>
                <Link className="text-link" href="/recover">Esqueceu a senha?</Link>
              </div>
              <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <button className="primary-button" type="submit">Entrar</button>
          </form>
          <div className="divider">ou</div>
          <Link href="/invite" className="secondary-button" style={{ display: "grid", placeItems: "center", textDecoration: "none" }}>Ativar convite</Link>
        </div>
      </section>
    </main>
  );
}
