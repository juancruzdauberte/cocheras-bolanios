// middleware.ts

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ESTA ES LA LÍNEA MÁS IMPORTANTE PARA EL POPUP
  // Permite que todas las peticiones a la API de NextAuth pasen sin ser verificadas.
  // Esto es necesario para que el login, logout, y el popup funcionen.
  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  // Define las rutas que son públicas y no requieren autenticación.
  const publicRoutes = ["/auth/signin", "/auth/error", "/auth/popup-callback"];

  // Si la ruta solicitada está en la lista de rutas públicas, permite el acceso.
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // Para cualquier otra ruta, verifica si el usuario tiene un token.
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // Si no hay token, redirige al usuario a la página de inicio de sesión.
  if (!token || token.error) {
    // Redirige al usuario a una página de error, pasándole el tipo de error.
    const url = new URL("/auth/error", request.url);
    url.searchParams.set("error", (token?.error as string) || "InvalidSession");
    return NextResponse.redirect(url);
  }

  // Si hay un token, permite que el usuario continúe.
  return NextResponse.next();
}

// Configuración para que el middleware se ejecute en casi todas las rutas,
// excepto en archivos estáticos y de imágenes.
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|public).*)"],
};
