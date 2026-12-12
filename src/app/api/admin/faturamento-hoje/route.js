import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { errorResponse } = await requireAdmin(request);
  if (errorResponse) return errorResponse;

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
