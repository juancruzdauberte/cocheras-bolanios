"use client";

import { Payment } from "@/app/lib/definitions";
import ContractPaymentCard from "./ContractPaymentCard";
import Link from "next/link";
import { useEffect, useState } from "react";

interface ContractPaymentsClientProps {
  payments: Payment[];
  contractId: number;
}

export default function ContractPaymentsClient({
  payments,
  contractId,
}: ContractPaymentsClientProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Calcular estadísticas
  const totalPagado = payments.reduce(
    (acc, p) => (p.estado === "pagado" ? acc + Number(p.monto) : acc),
    0
  );

  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      {/* Header con animación */}
      <div
        className={`mb-6 text-center transition-all duration-700 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        <div className="inline-flex items-center gap-2 mb-3">
          <div className="p-2 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
        </div>
        <h4 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-1">
          Pagos del Contrato
        </h4>
        <p className="text-gray-600 text-base">
          Gestión de pagos del contrato{" "}
          <span className="font-semibold">#{contractId}</span>
        </p>
      </div>

      {payments.length === 0 ? (
        /* Estado vacío mejorado */
        <div className="min-h-[50vh] flex items-center justify-center">
          <div
            className={`max-w-md w-full bg-white rounded-2xl shadow-xl p-10 text-center border-2 border-gray-100 transition-all duration-700 ${
              mounted ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            {/* Icono animado */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full animate-pulse" />
              </div>
              <div className="relative flex items-center justify-center animate-bounce-slow">
                <svg
                  className="w-20 h-20 text-indigo-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Sin Pagos Registrados
            </h3>
            <p className="text-gray-500 mb-6 text-sm leading-relaxed">
              Aún no hay pagos registrados para este contrato. Comienza creando
              el primer pago.
            </p>

            {/* Botón de acción */}
            <Link
              href={`/contract/${contractId}/payments/create`}
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
            >
              <svg
                className="w-5 h-5 transition-transform group-hover:rotate-90 duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Crear Primer Pago</span>
            </Link>

            {/* Info adicional */}
            <div className="mt-6 p-3 bg-blue-50 border-2 border-blue-100 rounded-lg">
              <p className="text-xs text-blue-800">
                <span className="font-semibold">💡 Tip:</span> Mantén un
                registro ordenado de todos los pagos
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Estadísticas Cards - Solo 2 */}
          <div className="flex justify-center gap-4 mb-6">
            {/* Total de Pagos */}
            <div
              className={`w-[300px] bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 text-white ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90 mb-1">Total de Pagos</p>
                  <p className="text-2xl font-bold">{payments.length}</p>
                </div>
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Total Pagado */}
            <div
              className={`w-[300px] bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 text-white ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90 mb-1">Total Pagado</p>
                  <p className="text-2xl font-bold">
                    ${totalPagado.toLocaleString("es-AR")}
                  </p>
                </div>
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Botón para crear nuevo pago */}
          <div
            className={`mb-6 flex justify-end transition-all duration-700 ${
              mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <Link
              href={`/contract/${contractId}/payments/create`}
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 text-sm"
            >
              <svg
                className="w-4 h-4 transition-transform group-hover:rotate-90 duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Registrar Nuevo Pago</span>
            </Link>
          </div>

          {/* Lista de Pagos con Grid Responsive */}
          <div className="flex flex-wrap gap-5">
            {payments.map((p: Payment, index: number) => (
              <div
                key={p.id}
                className={`transition-all duration-700 ${
                  mounted
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  transitionDelay: `${400 + index * 100}ms`,
                }}
              >
                <ContractPaymentCard payment={p} />
              </div>
            ))}
          </div>
        </>
      )}

      <style jsx>{`
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
