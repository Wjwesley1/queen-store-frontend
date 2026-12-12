import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await pool.query(
      "SELECT COUNT(*) as total FROM produtos WHERE estoque > 0 AND estoque <= 5"
    );
    return NextResponse.json({ total: parseInt(result.rows[0].total) || 0 });
  } catch {
    return NextResponse.json({ total: 0 });
  }
}
