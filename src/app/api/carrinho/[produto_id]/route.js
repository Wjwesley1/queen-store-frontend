import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function PUT(request, { params }) {
  const sessionId =
    request.headers.get("x-session-id") || request.headers.get("session");
  if (!sessionId) {
    return NextResponse.json({ erro: "Sessão não encontrada" }, { status: 400 });
  }

  try {
    const { produto_id } = await params;
    const produtoId = parseInt(produto_id);
    const { quantidade } = await request.json();

    if (quantidade === undefined || quantidade < 0) {
      return NextResponse.json({ erro: "Quantidade inválida" }, { status: 400 });
    }

    if (quantidade === 0) {
      const item = await pool.query(
        "SELECT quantidade FROM carrinho WHERE sessao = $1 AND produto_id = $2",
        [sessionId, produtoId]
      );
      if (item.rows.length > 0) {
        await pool.query(
          "UPDATE produtos SET estoque = estoque + $1 WHERE id = $2",
          [item.rows[0].quantidade, produtoId]
        );
      }
      await pool.query(
        "DELETE FROM carrinho WHERE sessao = $1 AND produto_id = $2",
        [sessionId, produtoId]
      );
      return NextResponse.json({ sucesso: true });
    }

    const result = await pool.query(
      "UPDATE carrinho SET quantidade = $1 WHERE sessao = $2 AND produto_id = $3 RETURNING *",
      [quantidade, sessionId, produtoId]
    );

    if (result.rowCount === 0) {
      return NextResponse.json({ erro: "Item não encontrado" }, { status: 404 });
    }
    return NextResponse.json({ sucesso: true });
  } catch (err) {
    return NextResponse.json({ erro: "Erro interno", detalhe: err.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const sessionId =
    request.headers.get("x-session-id") || request.headers.get("session");
  if (!sessionId) {
    return NextResponse.json({ erro: "Sessão não encontrada" }, { status: 400 });
  }

  try {
    const { produto_id } = await params;
    const produtoId = parseInt(produto_id);

    const item = await pool.query(
      "SELECT quantidade FROM carrinho WHERE sessao = $1 AND produto_id = $2",
      [sessionId, produtoId]
    );

    if (item.rows.length === 0) {
      return NextResponse.json({ erro: "Item não encontrado" }, { status: 404 });
    }

    await pool.query(
      "DELETE FROM carrinho WHERE sessao = $1 AND produto_id = $2",
      [sessionId, produtoId]
    );
    await pool.query(
      "UPDATE produtos SET estoque = estoque + $1 WHERE id = $2",
      [item.rows[0].quantidade, produtoId]
    );

    return NextResponse.json({ sucesso: true });
  } catch (err) {
    return NextResponse.json(
      { erro: "Erro ao remover item", detalhe: err.message },
      { status: 500 }
    );
  }
}
