import { NextResponse } from "next/server";

const EMAIL_TESTE = "admin@teste.com";
const SENHA_TESTE = "123456";

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, senha } = body;

    if (email !== EMAIL_TESTE || senha !== SENHA_TESTE) {
      return NextResponse.json(
        { message: "Email ou senha invalidos." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ ok: true });

    response.cookies.set({
      name: "auth-token",
      value: "teste-auth-token",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { message: "Requisicao invalida." },
      { status: 400 }
    );
  }
}
