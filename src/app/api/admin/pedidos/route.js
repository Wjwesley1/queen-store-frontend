import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM pedidos ORDER BY criado_em DESC");
    return NextResponse.json(result.rows);
  } catch (err) {
    return NextResponse.json({ erro: "Erro no servidor" }, { status: 500 });
  }
}
