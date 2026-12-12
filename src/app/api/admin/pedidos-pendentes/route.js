import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { errorResponse } = await requireAdmin(request);
  if (errorResponse) return errorResponse;

  try {
    const result = await pool.query(
      "SELECT COUNT(*) as total FROM pedidos WHERE status IN ('pendente', 'pago') OR status IS NULL"
    );
    return NextResponse.json({ total: parseInt(result.rows[0].total) || 0 });
  } catch {
    return NextResponse.json({ total: 0 });
  }
}
