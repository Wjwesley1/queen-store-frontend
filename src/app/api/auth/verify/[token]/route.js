import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(request, { params }) {
  try {
    const { token } = await params;
    const result = await pool.query(
      `SELECT * FROM clientes
       WHERE verification_token = $1 AND verification_expires > NOW()`,
      [token]
    );

    if (result.rows.length === 0) {
      return NextResponse.json({ erro: "Token inválido ou expirado" }, { status: 400 });
    }

    await pool.query(
      `UPDATE clientes
       SET is_verified = true, verification_token = NULL, verification_expires = NULL
       WHERE id = $1`,
      [result.rows[0].id]
    );

    return NextResponse.json({
      sucesso: true,
      mensagem: "Conta verificada! Pode logar agora.",
    });
  } catch (err) {
    return NextResponse.json({ erro: "Erro ao verificar conta" }, { status: 500 });
  }
}
