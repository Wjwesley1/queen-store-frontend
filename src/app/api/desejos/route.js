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
      `SELECT p.* FROM desejos d
       JOIN produtos p ON d.produto_id = p.id
       WHERE d.cliente_id = $1`,
      [cliente.id]
    );
    return NextResponse.json(result.rows);
  } catch (err) {
    return NextResponse.json({ erro: "Erro ao listar desejos" }, { status: 500 });
  }
}
