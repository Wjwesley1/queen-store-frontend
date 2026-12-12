import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET;

export async function POST(request) {
  try {
    const { email, senha } = await request.json();
    if (!email || !senha) {
      return NextResponse.json({ erro: "Email e senha obrigatórios" }, { status: 400 });
    }

    const result = await pool.query("SELECT * FROM clientes WHERE email = $1", [
      email.toLowerCase(),
    ]);
    if (result.rows.length === 0) {
      return NextResponse.json({ erro: "Email ou senha incorretos" }, { status: 400 });
    }

    const cliente = result.rows[0];
    if (!cliente.senha_hash) {
      return NextResponse.json({ erro: "Essa conta usa login com Google" }, { status: 400 });
    }
    if (!cliente.is_verified) {
      return NextResponse.json(
        { erro: "Confirme sua conta pelo email antes de logar" },
        { status: 403 }
      );
    }

    const senhaValida = await bcrypt.compare(senha, cliente.senha_hash);
    if (!senhaValida) {
      return NextResponse.json({ erro: "Email ou senha incorretos" }, { status: 400 });
    }

    const token = jwt.sign(
      { clienteId: cliente.id, is_admin: Boolean(cliente.is_admin) },
      JWT_SECRET,
      { expiresIn: "30d" }
    );

    return NextResponse.json({
      sucesso: true,
      token,
      cliente: {
        id: cliente.id,
        nome: cliente.nome,
        email: cliente.email,
        is_admin: Boolean(cliente.is_admin),
      },
    });
  } catch (err) {
    return NextResponse.json({ erro: "Erro no servidor", detalhe: err.message }, { status: 500 });
  }
}
