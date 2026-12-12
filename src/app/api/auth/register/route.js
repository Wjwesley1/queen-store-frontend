import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import pool from "@/lib/db";
import { enviarEmail, emailVerificacaoConta } from "@/lib/email";

export async function POST(request) {
  try {
    const { nome, email, senha, whatsapp } = await request.json();
    if (!nome || !email || !senha) {
      return NextResponse.json(
        { erro: "Nome, email e senha são obrigatórios" },
        { status: 400 }
      );
    }

    const existe = await pool.query("SELECT id FROM clientes WHERE email = $1", [
      email.toLowerCase(),
    ]);
    if (existe.rows.length > 0) {
      return NextResponse.json({ erro: "Email já cadastrado" }, { status: 400 });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await pool.query(
      `INSERT INTO clientes (nome, email, senha_hash, whatsapp, verification_token, verification_expires, is_verified)
       VALUES ($1, $2, $3, $4, $5, $6, false)`,
      [nome.trim(), email.toLowerCase(), senhaHash, whatsapp || null, token, expires]
    );

    const origin = new URL(request.url).origin;
    const verifyLink = `${origin}/verify/${token}`;
    await enviarEmail(
      email,
      nome,
      "Confirme sua conta Queen Store",
      emailVerificacaoConta(nome, verifyLink)
    );

    return NextResponse.json({
      sucesso: true,
      mensagem: "Cadastro realizado! Confira seu email para confirmar a conta.",
    });
  } catch (err) {
    return NextResponse.json(
      { erro: "Erro ao cadastrar", detalhe: err.message },
      { status: 500 }
    );
  }
}
