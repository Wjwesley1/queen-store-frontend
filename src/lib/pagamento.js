import pool from "@/lib/db";
import { enviarEmail, emailStatusPedido } from "@/lib/email";

export async function limparItensComprados(sessionId, itens) {
  if (!sessionId || !Array.isArray(itens)) return;

  const produtoIds = itens
    .map((item) => Number(item.produto_id))
    .filter((id) => Number.isInteger(id) && id > 0);

  if (produtoIds.length > 0) {
    await pool.query(
      "DELETE FROM carrinho WHERE sessao = $1 AND produto_id = ANY($2::int[])",
      [sessionId, produtoIds]
    );
  }
}

export async function confirmarPagamentoPedido({
  pedidoId,
  transactionNsu,
  slug,
  sessionId = null,
}) {
  const handle = process.env.INFINITEPAY_HANDLE;
  if (!handle) {
    console.error("INFINITEPAY_HANDLE não está configurado.");
    return {
      ok: false,
      status: 503,
      erro: "A confirmação do pagamento está temporariamente indisponível.",
    };
  }

  const pedidoResult = await pool.query(
    "SELECT id, cliente_nome, cliente_email, valor_total, status, itens FROM pedidos WHERE id = $1",
    [pedidoId]
  );
  if (pedidoResult.rows.length === 0) {
    return { ok: false, status: 404, erro: "Pedido não encontrado." };
  }

  const pedido = pedidoResult.rows[0];
  const itensPedido =
    typeof pedido.itens === "string" ? JSON.parse(pedido.itens) : pedido.itens;

  if (pedido.status === "pago") {
    await limparItensComprados(sessionId, itensPedido);
    return { ok: true, status_pagamento: "pago", pedido_id: pedidoId };
  }

  const verificationResponse = await fetch(
    "https://api.infinitepay.io/invoices/public/checkout/payment_check",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        handle,
        order_nsu: `queen-${pedidoId}`,
        transaction_nsu: transactionNsu.trim(),
        slug: slug.trim(),
      }),
      signal: AbortSignal.timeout(15000),
    }
  );

  const verification = await verificationResponse.json();
  if (!verificationResponse.ok) {
    console.error("Infinity Pay rejeitou a verificação:", verification);
    return {
      ok: false,
      status: 502,
      erro: "Não foi possível confirmar o pagamento agora.",
    };
  }

  const valorEsperado = Math.round(Number(pedido.valor_total) * 100);
  const valorConfirmado = Number(verification.amount);
  if (verification.paid !== true || valorConfirmado !== valorEsperado) {
    return { ok: true, status_pagamento: "pendente", pedido_id: pedidoId };
  }

  const client = await pool.connect();
  let pagoAgora = false;
  try {
    await client.query("BEGIN");
    const updateResult = await client.query(
      `UPDATE pedidos
       SET status = 'pago'
       WHERE id = $1 AND status = 'pendente'
       RETURNING id`,
      [pedidoId]
    );

    if (updateResult.rowCount > 0) {
      pagoAgora = true;
      for (const item of itensPedido) {
        const prodId = Number(item.produto_id);
        const qtd = Number(item.quantidade);
        if (
          Number.isInteger(prodId) &&
          prodId > 0 &&
          Number.isInteger(qtd) &&
          qtd > 0
        ) {
          await client.query(
            "UPDATE produtos SET estoque = GREATEST(estoque - $1, 0) WHERE id = $2",
            [qtd, prodId]
          );
        }
      }
    }
    await client.query("COMMIT");
  } catch (txError) {
    await client.query("ROLLBACK");
    throw txError;
  } finally {
    client.release();
  }

  if (pagoAgora && pedido.cliente_email?.includes("@")) {
    try {
      await enviarEmail(
        pedido.cliente_email,
        pedido.cliente_nome,
        `Pagamento confirmado do Pedido #${pedidoId} - Queen Store`,
        emailStatusPedido(pedido.cliente_nome, pedidoId, "pago")
      );
    } catch (emailError) {
      console.error("Pagamento confirmado, mas o e-mail falhou:", emailError);
    }
  }

  await limparItensComprados(sessionId, itensPedido);

  return { ok: true, status_pagamento: "pago", pedido_id: pedidoId };
}
