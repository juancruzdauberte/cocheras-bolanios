import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Si hay un error en el token y el usuario intenta acceder a rutas protegidas
    if (token?.error && !path.startsWith("/auth")) {
      const url = new URL("/auth/error", req.url);
      url.searchParams.set("error", token.error);
      return NextResponse.redirect(url);
    }

    // Si no hay token válido en rutas protegidas
    if (!token && !path.startsWith("/auth") && !path.startsWith("/api/auth")) {
      const url = new URL("/auth/signin", req.url);
      url.searchParams.set("callbackUrl", path);
      return NextResponse.redirect(url);
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname;
        
        // Permitir acceso a rutas públicas
        if (path.startsWith("/auth") || path.startsWith("/api/auth")) {
          return true;
        }

        // Para rutas protegidas, verificar token válido sin errores
        return !!token && !token.error;
      },
    },
  }
);

// Configurar qué rutas debe proteger el middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
