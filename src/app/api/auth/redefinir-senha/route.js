import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import pool from "@/lib/db";

export async function POST(request) {
  try {
    const { token, senha } = await request.json();
    if (typeof token !== "string" || !/^[a-f0-9]{64}$/i.test(token)) {
      return NextResponse.json(
        { erro: "Link inválido ou expirado. Solicite uma nova redefinição." },
        { status: 400 }
      );
    }
    if (typeof senha !== "string" || senha.length < 6) {
      return NextResponse.json(
        { erro: "A senha deve conter no mínimo 6 caracteres." },
        { status: 400 }
      );
    }

    const tokenArmazenado = `reset:${crypto
      .createHash("sha256")
      .update(token)
      .digest("hex")}`;
    const senhaHash = await bcrypt.hash(senha, 10);
    const result = await pool.query(
      `UPDATE clientes
       SET senha_hash = $1, verification_token = NULL, verification_expires = NULL
       WHERE verification_token = $2
         AND verification_expires > NOW()
         AND is_verified = true
         AND senha_hash IS NOT NULL
       RETURNING id`,
      [senhaHash, tokenArmazenado]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { erro: "Link inválido ou expirado. Solicite uma nova redefinição." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      mensagem: "Senha redefinida. Você já pode entrar com a nova senha.",
    });
  } catch (error) {
    console.error("Erro ao redefinir senha:", error);
    return NextResponse.json(
      { erro: "Não foi possível redefinir a senha." },
      { status: 500 }
    );
  }
}
