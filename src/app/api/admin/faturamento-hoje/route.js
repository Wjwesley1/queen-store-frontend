import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT COALESCE(SUM(valor_total), 0) as total
      FROM pedidos
      WHERE DATE(criado_em) = CURRENT_DATE AND status != 'pendente'
    `);
    return NextResponse.json({ total: parseFloat(result.rows[0].total) || 0 });
  } catch {
    return NextResponse.json({ total: 0 });
  }
}
