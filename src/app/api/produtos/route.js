import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { uploadBufferToCloudinary } from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM produtos ORDER BY id");
    return NextResponse.json(result.rows);
  } catch (err) {
    return NextResponse.json(
      { erro: "Erro no servidor", detalhe: err.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const { errorResponse } = await requireAdmin(request);
  if (errorResponse) return errorResponse;

  try {
    const formData = await request.formData();
    const nome = formData.get("nome");
    const preco = formData.get("preco");
    const estoque = formData.get("estoque");
    const categoria = formData.get("categoria");
    const descricao = formData.get("descricao");
    const ingredientes = formData.get("ingredientes");
    const frase_promocional = formData.get("frase_promocional");
    const badge = formData.get("badge");
    const video_url = formData.get("video_url");

    if (!nome || !preco || !categoria) {
      return NextResponse.json(
        { erro: "Nome, preço e categoria são obrigatórios" },
        { status: 400 }
      );
    }

    const files = formData.getAll("imagens");
    const imagensLinks = [];
    for (const file of files) {
      if (file && typeof file.arrayBuffer === "function" && file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        const link = await uploadBufferToCloudinary(buffer, file.name);
        imagensLinks.push(link);
      }
    }

    const result = await pool.query(
      `INSERT INTO produtos (
        nome, preco, estoque, categoria, descricao, ingredientes,
        frase_promocional, imagens, badge, video_url
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING id`,
      [
        String(nome).trim(),
        parseFloat(preco),
        parseInt(estoque) || 0,
        String(categoria),
        descricao ? String(descricao).trim() : null,
        ingredientes ? String(ingredientes).trim() : null,
        frase_promocional ? String(frase_promocional).trim() : null,
        JSON.stringify(imagensLinks),
        badge ? String(badge).trim() : null,
        video_url ? String(video_url).trim() : null,
      ]
    );

    return NextResponse.json(
      {
        sucesso: true,
        mensagem: `Produto "${nome}" cadastrado com sucesso!`,
        id: result.rows[0].id,
        imagens: imagensLinks,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { erro: "Erro ao cadastrar produto", detalhe: err.message },
      { status: 500 }
    );
  }
}
