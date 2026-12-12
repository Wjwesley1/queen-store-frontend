import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { getAuthClient } from "@/lib/auth";

export async function GET(request) {
  const cliente = await getAuthClient(request);
  if (!cliente) {
    return NextResponse.json({ erro: "Não autorizado" }, { status: 401 });
  }

  try {
    const result = await pool.query(
      "SELECT whatsapp, enderecos, cidade, estado, cep, complemento FROM clientes WHERE id = $1",
      [cliente.id]
    );
    return NextResponse.json(result.rows[0] || {});
  } catch (err) {
    return NextResponse.json({ erro: "Erro ao carregar endereços" }, { status: 500 });
  }
}

export async function PATCH(request) {
  const cliente = await getAuthClient(request);
  if (!cliente) {
    return NextResponse.json({ erro: "Não autorizado" }, { status: 401 });
  }

  try {
    const { whatsapp, enderecos, cidade, estado, cep, complemento } = await request.json();
    await pool.query(
      `UPDATE clientes SET
        whatsapp = COALESCE($1, whatsapp),
        enderecos = COALESCE($2, enderecos),
        cidade = COALESCE($3, cidade),
        estado = COALESCE($4, estado),
        cep = COALESCE($5, cep),
        complemento = COALESCE($6, complemento)
       WHERE id = $7`,
      [
        whatsapp || null,
        enderecos || null,
        cidade || null,
        estado || null,
        cep || null,
        complemento || null,
        cliente.id,
      ]
    );
    return NextResponse.json({ sucesso: true });
  } catch (err) {
    return NextResponse.json({ erro: "Erro ao salvar endereços" }, { status: 500 });
  }
}

export async function POST(request) {
  return PATCH(request);
}
