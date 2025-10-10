import jwt from "jsonwebtoken";

export function formatDateToInput(date?: string | Date | null) {
  if (!date) return "";
  const d = new Date(date);
  const month = (d.getMonth() + 1).toString().padStart(2, "0");
  const day = d.getDate().toString().padStart(2, "0");
  const year = d.getFullYear();
  return `${year}-${month}-${day}`;
}

export function verifyJWT(token: string) {
  const JWT_SECRET = process.env.JWT_SECRET!;

  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    console.error("Error al verificar JWT:", error);
    return null;
  }
}
