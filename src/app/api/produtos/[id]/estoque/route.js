import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(request, { params }) {
  const { errorResponse } = await requireAdmin(request);
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const { estoque } = await request.json();

    if (estoque === undefined || estoque < 0) {
      return NextResponse.json({ erro: "Estoque inválido" }, { status: 400 });
    }

    await pool.query("UPDATE produtos SET estoque = $1 WHERE id = $2", [estoque, id]);
    return NextResponse.json({ sucesso: true });
  } catch (err) {
    return NextResponse.json({ erro: "Erro no servidor", detalhe: err.message }, { status: 500 });
  }
}
