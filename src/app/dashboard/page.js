import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  async function logout() {
    "use server";

    const cookieStore = await cookies();
    cookieStore.delete("auth-token");
    redirect("/login");
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token")?.value;

  if (!token) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 p-4 text-zinc-100">
      <section className="w-full max-w-xl rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-xl shadow-black/30">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Area autenticada
        </p>
        <h1 className="text-3xl font-bold">Login realizado com sucesso</h1>
        <p className="mt-3 text-zinc-300">
          Este bloco representa sua area privada. Para reiniciar o teste, limpe o cookie auth-token no navegador e volte para /login.
        </p>
        <form action={logout} className="mt-6">
          <button
            type="submit"
            className="rounded-xl bg-emerald-500 px-4 py-2 font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            Sair
          </button>
        </form>
      </section>
    </main>
  );
}
