import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT DISTINCT categoria FROM produtos
      WHERE categoria IS NOT NULL AND categoria != ''
      ORDER BY categoria
    `);
    return NextResponse.json(result.rows.map((row) => row.categoria));
  } catch (err) {
    return NextResponse.json({ erro: "Erro no servidor", detalhe: err.message }, { status: 500 });
  }
}
