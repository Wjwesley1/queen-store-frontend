import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { enviarEmail, emailStatusPedido } from "@/lib/email";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const { status } = await request.json();

    const statusValidos = ["pendente", "pago", "enviado", "entregue", "concluido"];
    if (!statusValidos.includes(status)) {
      return NextResponse.json({ erro: "Status inválido" }, { status: 400 });
    }

    await pool.query("UPDATE pedidos SET status = $1 WHERE id = $2", [status, id]);

    const result = await pool.query("SELECT * FROM pedidos WHERE id = $1", [id]);
    const pedido = result.rows[0];

    if (
      pedido &&
      ["pago", "enviado", "entregue", "concluido"].includes(status) &&
      pedido.cliente_email?.includes("@")
    ) {
      await enviarEmail(
        pedido.cliente_email,
        pedido.cliente_nome,
        `Atualização do Pedido #${id} - Queen Store`,
        emailStatusPedido(pedido.cliente_nome, id, status)
      );
    }

    return NextResponse.json({ sucesso: true });
  } catch (err) {
    return NextResponse.json({ erro: "Erro no servidor", detalhe: err.message }, { status: 500 });
  }
}
