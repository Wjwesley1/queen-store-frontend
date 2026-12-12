import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await pool.query(
      "SELECT COUNT(*) as total FROM pedidos WHERE status IN ('pendente', 'pago') OR status IS NULL"
    );
    return NextResponse.json({ total: parseInt(result.rows[0].total) || 0 });
  } catch {
    return NextResponse.json({ total: 0 });
  }
}
