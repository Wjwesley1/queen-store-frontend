import { NextResponse } from "next/server";
import { confirmarPagamentoPedido } from "@/lib/pagamento";

export async function POST(request, { params }) {
  const { id } = await params;
  const pedidoId = Number(id);
  if (!Number.isInteger(pedidoId) || pedidoId < 1) {
    return NextResponse.json({ erro: "Pedido inválido." }, { status: 400 });
  }

  try {
    const { transaction_nsu: transactionNsu, slug } = await request.json();
    if (
      typeof transactionNsu !== "string" ||
      !transactionNsu.trim() ||
      typeof slug !== "string" ||
      !slug.trim()
    ) {
      return NextResponse.json(
        { erro: "Dados de confirmação do pagamento incompletos." },
        { status: 400 }
      );
    }

    const sessionId =
      request.headers.get("x-session-id") || request.headers.get("session");
    const resultado = await confirmarPagamentoPedido({
      pedidoId,
      transactionNsu,
      slug,
      sessionId,
    });

    if (!resultado.ok) {
      return NextResponse.json(
        { erro: resultado.erro },
        { status: resultado.status }
      );
    }

    return NextResponse.json({
      status_pagamento: resultado.status_pagamento,
      pedido_id: resultado.pedido_id,
    });
  } catch (error) {
    console.error("Erro ao confirmar pagamento Infinity Pay:", error);
    return NextResponse.json(
      { erro: "Não foi possível confirmar o pagamento agora." },
      { status: 500 }
    );
  }
}
