import { NextResponse } from "next/server";
import crypto from "crypto";
import pool from "@/lib/db";
import { enviarEmail, emailRecuperacaoSenha } from "@/lib/email";

const mensagemGenerica =
  "Se houver uma conta elegível para esse email, enviaremos um link para redefinir a senha.";

export async function POST(request) {
  try {
    const { email: emailInformado } = await request.json();
    const email = String(emailInformado || "").trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ erro: "Informe um email válido." }, { status: 400 });
    }

    if (!process.env.BREVO_API_KEY) {
      console.error("BREVO_API_KEY não está configurada.");
      return NextResponse.json(
        { erro: "O envio de emails está temporariamente indisponível." },
        { status: 503 }
      );
    }

    const clienteResult = await pool.query(
      `SELECT id, nome
       FROM clientes
       WHERE email = $1 AND is_verified = true AND senha_hash IS NOT NULL`,
      [email]
    );
    if (clienteResult.rows.length === 0) {
      return NextResponse.json({ sucesso: true, mensagem: mensagemGenerica });
    }

    const cliente = clienteResult.rows[0];
    const token = crypto.randomBytes(32).toString("hex");
    const tokenArmazenado = `reset:${crypto
      .createHash("sha256")
      .update(token)
      .digest("hex")}`;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
    const resetUrl = new URL("/resetar-senha", siteUrl);
    resetUrl.searchParams.set("token", token);

    await pool.query(
      `UPDATE clientes
       SET verification_token = $1,
           verification_expires = NOW() + INTERVAL '1 hour'
       WHERE id = $2 AND is_verified = true AND senha_hash IS NOT NULL`,
      [tokenArmazenado, cliente.id]
    );

    try {
      await enviarEmail(
        email,
        cliente.nome,
        "Redefinição de senha - Queen Store",
        emailRecuperacaoSenha(cliente.nome, resetUrl.toString())
      );
    } catch (emailError) {
      console.error("Falha ao enviar email de redefinição de senha:", emailError);
      await pool.query(
        `UPDATE clientes
         SET verification_token = NULL, verification_expires = NULL
         WHERE id = $1 AND verification_token = $2`,
        [cliente.id, tokenArmazenado]
      );
      return NextResponse.json(
        { erro: "Não foi possível enviar o email. Tente novamente mais tarde." },
        { status: 502 }
      );
    }

    return NextResponse.json({ sucesso: true, mensagem: mensagemGenerica });
  } catch (error) {
    console.error("Erro ao solicitar redefinição de senha:", error);
    return NextResponse.json(
      { erro: "Não foi possível processar a solicitação." },
      { status: 500 }
    );
  }
}
