import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import { getAuthClient } from "@/lib/auth";

export async function PATCH(request) {
  const cliente = await getAuthClient(request);
  if (!cliente) {
    return NextResponse.json({ erro: "Não autorizado" }, { status: 401 });
  }

  try {
    const {
      whatsapp,
      enderecos,
      cidade,
      estado,
      cep,
      complemento,
      senha,
      senha_confirm,
    } = await request.json();

    if (senha && senha !== senha_confirm) {
      return NextResponse.json({ erro: "Senhas não coincidem" }, { status: 400 });
    }

    const fields = [];
    const values = [];
    let i = 1;
    const add = (col, val) => {
      fields.push(`${col} = $${i++}`);
      values.push(val);
    };

    if (whatsapp !== undefined) add("whatsapp", whatsapp);
    if (enderecos !== undefined) add("enderecos", enderecos);
    if (cidade !== undefined) add("cidade", cidade);
    if (estado !== undefined) add("estado", estado);
    if (cep !== undefined) add("cep", cep);
    if (complemento !== undefined) add("complemento", complemento);
    if (senha) add("senha_hash", await bcrypt.hash(senha, 10));

    if (fields.length === 0) {
      return NextResponse.json({ erro: "Nada para atualizar" }, { status: 400 });
    }

    values.push(cliente.id);
    await pool.query(
      `UPDATE clientes SET ${fields.join(", ")} WHERE id = $${i}`,
      values
    );
    return NextResponse.json({ sucesso: true });
  } catch (err) {
    return NextResponse.json({ erro: "Erro ao atualizar cadastro" }, { status: 500 });
  }
}
