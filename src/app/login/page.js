"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@teste.com");
  const [senha, setSenha] = useState("123456");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setCarregando(true);
    setErro("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, senha }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Falha ao autenticar.");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setErro(err.message || "Nao foi possivel fazer login.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fff7ed] p-4 text-zinc-900">
      <div className="pointer-events-none absolute -left-24 -top-32 h-80 w-80 rounded-full bg-orange-300/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan-300/40 blur-3xl" />

      <section className="relative w-full max-w-md rounded-3xl border border-orange-200 bg-white/90 p-8 shadow-2xl shadow-orange-200/40 backdrop-blur">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
          Next.js + GSD
        </p>
        <h1 className="mb-2 text-3xl font-bold">Login de teste</h1>
        <p className="mb-6 text-sm text-zinc-600">
          Use as credenciais padrao para validar o fluxo rapidamente.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block space-y-1">
            <span className="text-sm font-medium">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-zinc-300 px-3 py-2 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              required
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Senha</span>
            <input
              type="password"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              className="w-full rounded-xl border border-zinc-300 px-3 py-2 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              required
            />
          </label>

          {erro ? (
            <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {erro}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={carregando}
            className="w-full rounded-xl bg-zinc-900 px-4 py-2 font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-600">
          Credenciais: admin@teste.com / 123456
        </p>
      </section>
    </main>
  );
}
