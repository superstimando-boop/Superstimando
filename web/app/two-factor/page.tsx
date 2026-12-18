"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useRef, useState } from "react";
import BrandPanel from "../components/BrandPanel";

export default function TwoFactorPage() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  function update(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...code];
    next[index] = digit;
    setCode(next);
    if (digit && index < 5) refs.current[index + 1]?.focus();
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (code.some((digit) => !digit)) {
      setError("Introduza os seis dígitos do código.");
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="auth-shell">
      <BrandPanel />
      <section className="auth-panel">
        <div className="auth-card">
          <h2>Verificação adicional</h2>
          <p>Introduza o código de seis dígitos enviado para o seu dispositivo confirmado.</p>
          <form className="auth-form" onSubmit={submit}>
            {error && <div className="alert alert-error" role="alert">{error}</div>}
            <div className="otp-grid" aria-label="Código de verificação">
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => { refs.current[index] = element; }}
                  value={digit}
                  inputMode="numeric"
                  aria-label={`Dígito ${index + 1}`}
                  onChange={(event) => update(index, event.target.value)}
                />
              ))}
            </div>
            <button className="primary-button" type="submit">Confirmar</button>
          </form>
        </div>
      </section>
    </main>
  );
}
