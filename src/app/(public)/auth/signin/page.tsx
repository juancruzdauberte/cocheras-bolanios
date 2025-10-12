"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { redirect, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function SignInPage() {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  // Limpiar cualquier sesión corrupta al cargar la página
  useEffect(() => {
    const cleanCorruptedSession = async () => {
      if (session?.user && (!session.user.id || session.user.id === null)) {
        console.log("Sesión corrupta detectada, limpiando...");
        await signOut({ redirect: false });
      }
    };

    cleanCorruptedSession();
  }, [session]);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    try {
      // Asegurarse de que no hay sesión previa antes de iniciar sesión
      await signOut({ redirect: false });

      // Pequeño delay para asegurar que se limpien las cookies
      setTimeout(async () => {
        await signIn("google", { callbackUrl });
      }, 300);
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      setIsSigningIn(false);
    }
  };

  // Si hay una sesión válida, redirigir
  if (session?.user?.id) {
    redirect(callbackUrl);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4">
      <div className="w-full max-w-md">
        {/* Card principal */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-8 border border-gray-100">
          {/* Logo y título */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg mb-2">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Bienvenido</h1>
            <p className="text-gray-600">Inicia sesión para continuar</p>
          </div>

          {/* Botón de Google */}
          <div className="space-y-4">
            <button
              onClick={handleSignIn}
              disabled={isSigningIn}
              className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-semibold py-4 px-6 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 group disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSigningIn ? (
                <>
                  <div className="w-6 h-6 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-base">Iniciando sesión...</span>
                </>
              ) : (
                <>
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span className="text-base">Continuar con Google</span>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">
                  Inicio de sesión seguro
                </span>
              </div>
            </div>

            {/* Info adicional */}
            <div className="text-center">
              <p className="text-sm text-gray-500">
                Al continuar, aceptas nuestros{" "}
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
                >
                  Términos de Servicio
                </a>{" "}
                y{" "}
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
                >
                  Política de Privacidad
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            ¿Necesitas ayuda?{" "}
            <a
              href="#"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              Contáctanos
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
