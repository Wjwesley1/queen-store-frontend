import jwt from "jsonwebtoken";
import pool from "./db";

const JWT_SECRET = process.env.JWT_SECRET;

export async function getAuthClient(request) {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.split("Bearer ")[1];
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const result = await pool.query(
      "SELECT id, nome, email, is_admin FROM clientes WHERE id = $1",
      [decoded.clienteId]
    );
    return result.rows[0] || null;
  } catch {
    return null;
  }
}
