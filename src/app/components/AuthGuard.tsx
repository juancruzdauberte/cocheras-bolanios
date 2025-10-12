// app/components/AuthGuard.tsx

"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import React from "react";
// import LoadingSpinner from "./LoadingSpinner";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { status } = useSession();

  // Estado 1: Cargando la sesión
  // Muestra un spinner o un esqueleto de UI mientras NextAuth verifica el token.
  // if (status === "loading") {
  //   return <LoadingSpinner text="Cargando..." />;
  // }

  // Estado 2: No autenticado
  // Si la sesión no existe, redirige al usuario a la página de inicio de sesión.
  if (status === "unauthenticated") {
    // La función redirect de Next.js es ideal para esto.
    redirect("/auth/signin");
  }

  // Estado 3: Autenticado
  // Si la sesión existe, renderiza el contenido protegido.
  return <>{children}</>;
}
