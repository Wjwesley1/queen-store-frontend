import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(request) {
  const sessionId =
    request.headers.get("x-session-id") || request.headers.get("session");
  if (!sessionId) return NextResponse.json([]);

  try {
    const result = await pool.query(
      `SELECT c.id, c.produto_id, c.quantidade,
              p.nome, p.preco, p.imagens, p.estoque AS estoque_atual
       FROM carrinho c
       JOIN produtos p ON c.produto_id = p.id
       WHERE c.sessao = $1
       ORDER BY c.id`,
      [sessionId]
    );

    const itens = result.rows.map((item) => ({
      ...item,
      imagem: item.imagens?.[0] || null,
    }));

    return NextResponse.json(itens);
  } catch (err) {
    return NextResponse.json(
      { erro: "Erro ao carregar carrinho", detalhe: err.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const sessionId =
    request.headers.get("x-session-id") || request.headers.get("session");
  if (!sessionId) {
    return NextResponse.json({ erro: "Sessão não encontrada" }, { status: 400 });
  }

  try {
    const { produto_id, quantidade = 1 } = await request.json();
    if (!produto_id) {
      return NextResponse.json({ erro: "Produto inválido" }, { status: 400 });
    }

    const produtoId = Number(produto_id);
    const qtd = Number(quantidade);
    if (!Number.isInteger(produtoId) || produtoId < 1) {
      return NextResponse.json({ erro: "Produto inválido" }, { status: 400 });
    }
    if (!Number.isInteger(qtd) || qtd < 1) {
      return NextResponse.json({ erro: "Quantidade inválida" }, { status: 400 });
    }

    const check = await pool.query(
      "SELECT estoque, nome FROM produtos WHERE id = $1",
      [produtoId]
    );
    if (check.rows.length === 0) {
      return NextResponse.json({ erro: "Produto não encontrado" }, { status: 404 });
    }

    const produto = check.rows[0];
    const existente = await pool.query(
      "SELECT quantidade FROM carrinho WHERE sessao = $1 AND produto_id = $2",
      [sessionId, produtoId]
    );
    const qtdAtual = existente.rows[0]?.quantidade || 0;

    if (produto.estoque < qtdAtual + qtd) {
      return NextResponse.json(
        { erro: "Estoque insuficiente", disponivel: produto.estoque },
        { status: 400 }
      );
    }

    await pool.query(
      `INSERT INTO carrinho (sessao, produto_id, quantidade)
       VALUES ($1, $2, $3)
       ON CONFLICT (sessao, produto_id)
       DO UPDATE SET quantidade = carrinho.quantidade + EXCLUDED.quantidade`,
      [sessionId, produtoId, qtd]
    );

    return NextResponse.json({
      sucesso: true,
      mensagem: `${qtd} × ${produto.nome} adicionado(s)!`,
    });
  } catch (err) {
    return NextResponse.json({ erro: "Erro interno", detalhe: err.message }, { status: 500 });
  }
}
