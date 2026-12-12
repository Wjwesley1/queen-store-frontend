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
      "SELECT nome, email, whatsapp, enderecos, cidade, estado, cep, complemento FROM clientes WHERE id = $1",
      [cliente.id]
    );
    if (result.rows.length === 0) {
      return NextResponse.json({ erro: "Dados não encontrados" }, { status: 404 });
    }
    return NextResponse.json(result.rows[0]);
  } catch (err) {
    return NextResponse.json({ erro: "Erro interno" }, { status: 500 });
  }
}
