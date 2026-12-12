import { NextResponse } from "next/server";
import { confirmarPagamentoPedido } from "@/lib/pagamento";

export async function POST(request) {
  try {
    const body = await request.json();
    const orderNsu = body?.order_nsu;
    const transactionNsu = body?.transaction_nsu;
    const slug = body?.invoice_slug || body?.slug;

    const match =
      typeof orderNsu === "string" ? orderNsu.trim().match(/^queen-(\d+)$/) : null;
    const pedidoId = match ? Number(match[1]) : NaN;

    if (
      !Number.isInteger(pedidoId) ||
      pedidoId < 1 ||
      typeof transactionNsu !== "string" ||
      !transactionNsu.trim() ||
      typeof slug !== "string" ||
      !slug.trim()
    ) {
      return NextResponse.json(
        { erro: "Payload de webhook inválido." },
        { status: 400 }
      );
    }

    const resultado = await confirmarPagamentoPedido({
      pedidoId,
      transactionNsu,
      slug,
    });

    if (!resultado.ok) {
      return NextResponse.json(
        { erro: resultado.erro },
        { status: resultado.status }
      );
    }

    return NextResponse.json({
      success: true,
      pedido_id: resultado.pedido_id,
      status_pagamento: resultado.status_pagamento,
    });
  } catch (error) {
    console.error("Erro no webhook InfinitePay:", error);
    return NextResponse.json(
      { erro: "Erro ao processar webhook." },
      { status: 500 }
    );
  }
}
