import { NextResponse } from "next/server";
import crypto from "crypto";
import pool from "@/lib/db";
import { enviarEmail, emailVerificacaoConta } from "@/lib/email";

export async function POST(request) {
  try {
    const { email } = await request.json();
    if (!email) {
      return NextResponse.json({ erro: "Email obrigatório" }, { status: 400 });
    }

    const result = await pool.query(
      "SELECT id, nome, is_verified FROM clientes WHERE email = $1",
      [email.toLowerCase()]
    );
    if (result.rows.length === 0) {
      return NextResponse.json({ erro: "Email não encontrado" }, { status: 404 });
    }

    const user = result.rows[0];
    if (user.is_verified) {
      return NextResponse.json({ erro: "Conta já verificada" }, { status: 400 });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await pool.query(
      "UPDATE clientes SET verification_token = $1, verification_expires = $2 WHERE id = $3",
      [token, expires, user.id]
    );

    const origin = new URL(request.url).origin;
    const verifyLink = `${origin}/verify/${token}`;
    await enviarEmail(
      email,
      user.nome,
      "Reenvio: Confirme sua conta Queen Store",
      emailVerificacaoConta(user.nome, verifyLink)
    );

    return NextResponse.json({
      sucesso: true,
      mensagem: "Email de confirmação reenviado!",
    });
  } catch (err) {
    return NextResponse.json({ erro: "Erro ao reenviar email" }, { status: 500 });
  }
}
