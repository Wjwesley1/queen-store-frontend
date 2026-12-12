import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const result = await pool.query("SELECT * FROM produtos WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return NextResponse.json({ erro: "Produto não encontrado" }, { status: 404 });
    }
    return NextResponse.json(result.rows[0]);
  } catch (err) {
    return NextResponse.json({ erro: "Erro no servidor", detalhe: err.message }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  const { errorResponse } = await requireAdmin(request);
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const campos = await request.json();
    const camposPermitidos = [
      "nome",
      "preco",
      "estoque",
      "categoria",
      "descricao",
      "badge",
      "ingredientes",
      "frase_promocional",
    ];
    const updates = [];
    const values = [];
    let index = 1;

    Object.keys(campos).forEach((key) => {
      if (camposPermitidos.includes(key)) {
        updates.push(`${key} = $${index}`);
        values.push(campos[key]);
        index++;
      }
    });

    if (updates.length === 0) {
      return NextResponse.json({ erro: "Nenhum campo para atualizar" }, { status: 400 });
    }

    values.push(id);
    await pool.query(`UPDATE produtos SET ${updates.join(", ")} WHERE id = $${index}`, values);
    return NextResponse.json({ sucesso: true });
  } catch (err) {
    return NextResponse.json({ erro: "Erro no servidor", detalhe: err.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const { errorResponse } = await requireAdmin(request);
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    await pool.query("DELETE FROM produtos WHERE id = $1", [id]);
    return NextResponse.json({ sucesso: true });
  } catch (err) {
    return NextResponse.json({ erro: "Erro no servidor", detalhe: err.message }, { status: 500 });
  }
}
