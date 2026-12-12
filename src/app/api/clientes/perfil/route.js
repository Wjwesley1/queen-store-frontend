import { NextResponse } from "next/server";
import { getAuthClient } from "@/lib/auth";

export async function GET(request) {
  const cliente = await getAuthClient(request);
  if (!cliente) {
    return NextResponse.json({ erro: "Não autorizado" }, { status: 401 });
  }
  return NextResponse.json({ cliente });
}
