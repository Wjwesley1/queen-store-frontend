import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import pool from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET;
const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
);

export async function POST(request) {
  try {
    const { token } = await request.json();
    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience:
        process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const googleId = payload.sub;
    const email = payload.email;
    const nome = payload.name || email.split("@")[0];

    let result = await pool.query(
      "SELECT * FROM clientes WHERE google_id = $1 OR email = $2",
      [googleId, email]
    );
    let cliente = result.rows[0];

    if (!cliente) {
      result = await pool.query(
        `INSERT INTO clientes (nome, email, google_id, is_verified)
         VALUES ($1, $2, $3, true)
         RETURNING id, nome, email, is_admin`,
        [nome, email, googleId]
      );
      cliente = result.rows[0];
    } else if (!cliente.google_id) {
      await pool.query(
        "UPDATE clientes SET google_id = $1, is_verified = true WHERE id = $2",
        [googleId, cliente.id]
      );
    }

    const jwtToken = jwt.sign(
      { clienteId: cliente.id, is_admin: Boolean(cliente.is_admin) },
      JWT_SECRET,
      { expiresIn: "30d" }
    );

    return NextResponse.json({
      sucesso: true,
      token: jwtToken,
      cliente: {
        id: cliente.id,
        nome: cliente.nome || nome,
        email: cliente.email || email,
        is_admin: Boolean(cliente.is_admin),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { erro: "Token Google inválido", detalhe: err.message },
      { status: 400 }
    );
  }
}
