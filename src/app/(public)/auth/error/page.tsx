"use client";

import { useSearchParams } from "next/navigation";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ErrorPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const [isCleaningSession, setIsCleaningSession] = useState(false);

  // Limpiar la sesión automáticamente cuando hay un error de usuario
  useEffect(() => {
    const cleanSession = async () => {
      // Si el error indica que el usuario no fue encontrado o hay un error de DB
      if (
        error === "UserNotFound" ||
        error === "DatabaseError" ||
        error === "Configuration"
      ) {
        try {
          // Cerrar sesión silenciosamente sin redirigir
          await signOut({ redirect: false });
          console.log("Sesión limpiada debido a error:", error);
        } catch (err) {
          console.error("Error al limpiar sesión:", err);
        }
      }
    };

    cleanSession();
  }, [error]);

  const handleRetryLogin = async () => {
    setIsCleaningSession(true);
    try {
      // Asegurarse de limpiar la sesión antes de redirigir
      await signOut({ redirect: false });
      // Pequeño delay para asegurar que se limpien las cookies
      setTimeout(() => {
        window.location.href = "/auth/signin";
      }, 300);
    } catch (err) {
      console.error("Error al limpiar sesión:", err);
      window.location.href = "/auth/signin";
    }
  };

  // Mapeo de errores comunes de NextAuth
  const errorMessages: {
    [key: string]: { title: string; description: string };
  } = {
    Configuration: {
      title: "Error de Configuración",
      description:
        "Hay un problema con la configuración del servidor. Por favor, contacta al soporte.",
    },
    AccessDenied: {
      title: "Acceso Denegado",
      description: "No tienes permisos para acceder a este recurso.",
    },
    Verification: {
      title: "Error de Verificación",
      description: "El token de verificación ha expirado o ya fue utilizado.",
    },
    UserNotFound: {
      title: "Usuario no Encontrado",
      description:
        "Tu cuenta de Google no está registrada en nuestro sistema. Por favor, contacta al administrador para obtener acceso.",
    },
    DatabaseError: {
      title: "Error del Servidor",
      description:
        "Hubo un problema al verificar tu cuenta. Por favor, intenta nuevamente en unos momentos.",
    },
    Default: {
      title: "Error de Autenticación",
      description:
        "Hubo un problema con la autenticación. Por favor, intenta nuevamente.",
    },
  };

  const currentError =
    error && errorMessages[error]
      ? errorMessages[error]
      : errorMessages.Default;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-orange-50 px-4">
      <div className="w-full max-w-md">
        {/* Card principal */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 border border-gray-100">
          {/* Icono de error */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-full shadow-lg mb-4">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
          </div>

          {/* Contenido del error */}
          <div className="text-center space-y-3">
            <h1 className="text-2xl font-bold text-gray-900">
              {currentError.title}
            </h1>
            <p className="text-gray-600 leading-relaxed">
              {currentError.description}
            </p>
          </div>

          {/* Información adicional del error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">
                    Código de error:
                  </p>
                  <p className="text-sm text-red-700 font-mono mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">
                ¿Qué puedes hacer?
              </span>
            </div>
          </div>

          {/* Acciones */}
          <div className="space-y-3">
            <button
              onClick={handleRetryLogin}
              disabled={isCleaningSession}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isCleaningSession ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Limpiando sesión...</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                    />
                  </svg>
                  <span>Volver a Iniciar Sesión</span>
                </>
              )}
            </button>

            <Link
              href="/"
              className="w-full flex items-center justify-center gap-2 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Ir al Inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
