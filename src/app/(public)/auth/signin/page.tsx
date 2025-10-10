"use client"; // <-- ¡Muy importante! Esto lo convierte en un Componente de Cliente.

import { useSession, signIn } from "next-auth/react";
import { redirect } from "next/navigation";
import React from "react";

export default function SignInPage() {
  // El hook useSession nos da el estado de la sesión y los datos del usuario.
  const { data: session, status } = useSession();

  // 'status' puede ser: 'loading', 'authenticated', 'unauthenticated'
  if (status === "loading") {
    return <div>Cargando sesión...</div>;
  }

  // Si el usuario ya está autenticado, mostramos su información y un botón para cerrar sesión.
  if (session) {
    redirect("/");
  }

  // Si el usuario no está autenticado, mostramos el botón para iniciar sesión.
  return (
    <div
      style={{
        fontFamily: "sans-serif",
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <h1>Iniciar Sesión</h1>
      <p>No has iniciado sesión.</p>
      <br />
      <button
        onClick={() => signIn("google")} // 'google' es el ID de tu GoogleProvider
        style={{ padding: "10px 20px", cursor: "pointer" }}
      >
        Iniciar sesión con Google
      </button>
    </div>
  );
}
