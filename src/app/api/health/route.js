import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { status: "ERRO", motivo: "DATABASE_URL não configurada" },
      { status: 500 }
    );
  }

  try {
    const result = await pool.query("SELECT NOW()");
    return NextResponse.json({
      status: "OK",
      banco: "conectado",
      hora_banco: result.rows[0].now,
      timestamp: new Date().toLocaleString("pt-BR"),
    });
  } catch (err) {
    return NextResponse.json(
      { status: "ERRO", motivo: "Falha PostgreSQL", erro: err.message },
      { status: 500 }
    );
  }
}
