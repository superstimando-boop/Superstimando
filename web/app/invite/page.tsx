"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import BrandPanel from "../components/BrandPanel";

export default function InvitePage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [serial, setSerial] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function activate(event: FormEvent) {
    event.preventDefault();
    if (code.trim().length < 6 || serial.trim().length < 6) {
      setError("Introduza o código e o número de série do convite.");
      return;
    }
    if (password.length < 10) {
      setError("Crie uma senha com pelo menos 10 caracteres.");
      return;
    }
    sessionStorage.setItem("saber-user", "Novo membro");
    router.push("/dashboard");
  }

  return (
    <main className="auth-shell">
      <BrandPanel />
      <section className="auth-panel">
        <div className="auth-card">
          <h2>Ativar convite</h2>
          <p>Introduza os dados recebidos do administrador.</p>
          <form className="auth-form" onSubmit={activate}>
            {error && <div className="alert alert-error" role="alert">{error}</div>}
            <div className="field">
              <label htmlFor="code">Código do convite</label>
              <input id="code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Ex.: SABER-24X" />
            </div>
            <div className="field">
              <label htmlFor="serial">Número de série</label>
              <input id="serial" value={serial} onChange={(e) => setSerial(e.target.value)} placeholder="Ex.: 2026-000123" />
            </div>
            <div className="field">
              <label htmlFor="password">Criar senha</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mínimo 10 caracteres" />
            </div>
            <button className="primary-button" type="submit">Ativar conta</button>
          </form>
          <div className="auth-switch">Já tem conta? <Link className="text-link" href="/login">Entrar</Link></div>
        </div>
      </section>
    </main>
  );
}
