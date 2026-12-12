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
      "SELECT * FROM pedidos WHERE cliente_email = $1 ORDER BY criado_em DESC",
      [cliente.email]
    );
    return NextResponse.json(result.rows);
  } catch (err) {
    return NextResponse.json({ erro: "Erro ao carregar pedidos" }, { status: 500 });
  }
}
