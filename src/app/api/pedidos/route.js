import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request) {
  try {
    const {
      cliente_nome = "Cliente",
      cliente_whatsapp = "Não informado",
      cliente_email = "Não informado",
    } = await request.json();
    const sessionId =
      request.headers.get("x-session-id") || request.headers.get("session");

    if (!sessionId) {
      return NextResponse.json({ erro: "Sessão não encontrada" }, { status: 400 });
    }

    const handle = process.env.INFINITEPAY_HANDLE;
    if (!handle) {
      console.error("INFINITEPAY_HANDLE não está configurado.");
      return NextResponse.json(
        { erro: "O pagamento está temporariamente indisponível." },
        { status: 503 }
      );
    }

    const nome = String(cliente_nome).trim();
    const whatsapp = String(cliente_whatsapp).replace(/\D/g, "");
    const email = String(cliente_email).trim();
    if (!nome || !whatsapp) {
      return NextResponse.json(
        { erro: "Nome e WhatsApp são obrigatórios." },
        { status: 400 }
      );
    }

    const cartResult = await pool.query(
      `SELECT c.produto_id, c.quantidade, p.nome, p.preco, p.estoque
       FROM carrinho c
       JOIN produtos p ON p.id = c.produto_id
       WHERE c.sessao = $1
       ORDER BY c.id`,
      [sessionId]
    );

    if (cartResult.rows.length === 0) {
      return NextResponse.json({ erro: "Carrinho vazio" }, { status: 400 });
    }

    for (const item of cartResult.rows) {
      if (Number(item.estoque) < Number(item.quantidade)) {
        return NextResponse.json(
          {
            erro: `Estoque insuficiente para "${item.nome}". Disponível: ${item.estoque}.`,
          },
          { status: 400 }
        );
      }
    }

    const itens = cartResult.rows.map((item) => {
      const quantidade = Number(item.quantidade);
      const precoCentavos = Math.round(Number(item.preco) * 100);
      if (!Number.isInteger(quantidade) || quantidade < 1 || precoCentavos < 1) {
        throw new Error(`Item inválido no carrinho: ${item.produto_id}`);
      }

      return {
        produto_id: item.produto_id,
        nome: item.nome,
        quantidade,
        preco: precoCentavos / 100,
        preco_centavos: precoCentavos,
      };
    });
    const totalCentavos = itens.reduce(
      (total, item) => total + item.preco_centavos * item.quantidade,
      0
    );
    if (!Number.isSafeInteger(totalCentavos) || totalCentavos < 1) {
      return NextResponse.json({ erro: "Valor do pedido inválido." }, { status: 400 });
    }
    const valorTotal = totalCentavos / 100;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
    const siteOrigin = new URL(siteUrl).origin;

    const result = await pool.query(
      `INSERT INTO pedidos (cliente_nome, cliente_whatsapp, cliente_email, itens, valor_total, status, criado_em)
       VALUES ($1, $2, $3, $4, $5, 'pendente', NOW())
       RETURNING id`,
      [nome, whatsapp, email || "Não informado", JSON.stringify(itens), valorTotal]
    );

    const pedidoId = result.rows[0].id;
    const orderNsu = `queen-${pedidoId}`;
    const redirectUrl = new URL("/pagamento/retorno", siteOrigin);
    redirectUrl.searchParams.set("pedido_id", String(pedidoId));
    const webhookUrl = siteOrigin.startsWith("https://")
      ? new URL("/api/webhooks/infinitepay", siteOrigin).toString()
      : null;

    let checkoutResponse;
    try {
      checkoutResponse = await fetch(
        "https://api.infinitepay.io/invoices/public/checkout/links",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            handle,
            order_nsu: orderNsu,
            redirect_url: redirectUrl.toString(),
            ...(webhookUrl ? { webhook_url: webhookUrl } : {}),
            items: itens.map((item) => ({
              quantity: item.quantidade,
              price: item.preco_centavos,
              description: item.nome,
            })),
            customer: {
              name: nome,
              ...(email && email !== "Não informado" ? { email } : {}),
              phone_number: whatsapp,
            },
          }),
          signal: AbortSignal.timeout(15000),
        }
      );

      const checkoutData = await checkoutResponse.json();
      const checkoutUrl = checkoutData.url;
      if (
        !checkoutResponse.ok ||
        typeof checkoutUrl !== "string" ||
        !checkoutUrl.startsWith("https://checkout.infinitepay.io/")
      ) {
        throw new Error(
          checkoutData.message || "Resposta inválida ao criar checkout Infinity Pay."
        );
      }

      return NextResponse.json({
        sucesso: true,
        pedido_id: pedidoId,
        checkout_url: checkoutUrl,
      });
    } catch (error) {
      console.error("Erro ao criar checkout Infinity Pay:", error);
      await pool.query("DELETE FROM pedidos WHERE id = $1 AND status = 'pendente'", [
        pedidoId,
      ]);
      return NextResponse.json(
        { erro: "Não foi possível iniciar o pagamento. Tente novamente." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("Erro ao criar pedido:", err);
    return NextResponse.json(
      { erro: "Não foi possível criar o pedido." },
      { status: 500 }
    );
  }
}
