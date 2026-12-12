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
    const produtoId = Number(produto_id);
    const { quantidade } = await request.json();
    const qtd = Number(quantidade);

    if (!Number.isInteger(produtoId) || produtoId < 1) {
      return NextResponse.json({ erro: "Produto inválido" }, { status: 400 });
    }
    if (!Number.isInteger(qtd) || qtd < 0) {
      return NextResponse.json({ erro: "Quantidade inválida" }, { status: 400 });
    }

    if (qtd === 0) {
      await pool.query(
        "DELETE FROM carrinho WHERE sessao = $1 AND produto_id = $2",
        [sessionId, produtoId]
      );
      return NextResponse.json({ sucesso: true });
    }

    const prodCheck = await pool.query(
      "SELECT estoque FROM produtos WHERE id = $1",
      [produtoId]
    );
    if (prodCheck.rows.length === 0) {
      return NextResponse.json({ erro: "Produto não encontrado" }, { status: 404 });
    }
    if (prodCheck.rows[0].estoque < qtd) {
      return NextResponse.json(
        { erro: "Estoque insuficiente", disponivel: prodCheck.rows[0].estoque },
        { status: 400 }
      );
    }

    const result = await pool.query(
      "UPDATE carrinho SET quantidade = $1 WHERE sessao = $2 AND produto_id = $3 RETURNING *",
      [qtd, sessionId, produtoId]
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
    const produtoId = Number(produto_id);
    if (!Number.isInteger(produtoId) || produtoId < 1) {
      return NextResponse.json({ erro: "Produto inválido" }, { status: 400 });
    }

    const result = await pool.query(
      "DELETE FROM carrinho WHERE sessao = $1 AND produto_id = $2 RETURNING id",
      [sessionId, produtoId]
    );

    if (result.rowCount === 0) {
      return NextResponse.json({ erro: "Item não encontrado" }, { status: 404 });
    }

    return NextResponse.json({ sucesso: true });
  } catch (err) {
    return NextResponse.json(
      { erro: "Erro ao remover item", detalhe: err.message },
      { status: 500 }
    );
  }
}
