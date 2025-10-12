"use client";

import { Payment } from "@/app/lib/definitions";
import { JSX, useState } from "react";

export default function ContractPaymentCard({ payment }: { payment: Payment }) {
  const [isHovered, setIsHovered] = useState(false);

  const estadoConfig = {
    pendiente: {
      bg: "bg-gradient-to-br from-yellow-50 to-amber-50",
      badge: "bg-yellow-100 text-yellow-700 border-yellow-200",
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      iconColor: "text-yellow-600",
    },
    pagado: {
      bg: "bg-gradient-to-br from-green-50 to-emerald-50",
      badge: "bg-green-100 text-green-700 border-green-200",
      icon: (
        <svg
          className="w-4 h-4"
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
      ),
      iconColor: "text-green-600",
    },
    atrasado: {
      bg: "bg-gradient-to-br from-red-50 to-rose-50",
      badge: "bg-red-100 text-red-700 border-red-200",
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      iconColor: "text-red-600",
    },
  };

  const metodoPagoIcons: { [key: string]: JSX.Element } = {
    efectivo: (
      <svg
        className="w-4 h-4"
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
    ),
    transferencia: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
        />
      </svg>
    ),
    tarjeta: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
        />
      </svg>
    ),
    debito: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
        />
      </svg>
    ),
  };

  const config = estadoConfig[payment.estado];
  const metodoIcon =
    metodoPagoIcons[payment.metodo.toLowerCase()] || metodoPagoIcons.efectivo;

  const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative overflow-hidden rounded-xl border-2 w-[380px]
        ${config.bg} border-gray-100
        shadow-md hover:shadow-xl 
        transition-all duration-300 ease-out
        ${isHovered ? "scale-[1.02] -translate-y-1" : "scale-100"}
      `}
    >
      {/* Efecto de brillo animado */}
      <div
        className={`
          absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent
          transition-transform duration-1000
          ${isHovered ? "translate-x-full" : "-translate-x-full"}
        `}
      />

      <div className="relative p-4">
        {/* Header con periodo y estado */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div
              className={`${config.iconColor} p-1.5 bg-white rounded-lg shadow-sm`}
            >
              {config.icon}
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">
                {meses[payment.mes - 1]} {payment.anio}
              </h3>
              <p className="text-xs text-gray-500">Periodo de pago</p>
            </div>
          </div>

          <span
            className={`
            ${config.badge} 
            px-2.5 py-1 rounded-full text-xs font-semibold 
            border shadow-sm
            animate-pulse
          `}
          >
            {payment.estado.charAt(0).toUpperCase() + payment.estado.slice(1)}
          </span>
        </div>

        {/* Divisor */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-3" />

        {/* Información del pago */}
        <div className="grid grid-cols-2 gap-3">
          {/* Monto */}
          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-white/40 shadow-sm">
            <p className="text-xs text-gray-500 mb-0.5 font-medium">Monto</p>
            <p className="text-xl font-bold text-gray-800">
              ${payment.monto.toLocaleString("es-AR")}
            </p>
          </div>

          {/* Fecha de pago */}
          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-white/40 shadow-sm">
            <p className="text-xs text-gray-500 mb-0.5 font-medium">
              Fecha de Pago
            </p>
            <p className="text-base font-semibold text-gray-800">
              {new Date(payment.fecha_pago).toLocaleDateString("es-AR", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Método de pago */}
        <div className="mt-3 bg-white/60 backdrop-blur-sm rounded-lg p-2.5 border border-white/40 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-gradient-to-br from-blue-500 to-purple-500 rounded-md text-white shadow-md">
              {metodoIcon}
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">
                Método de Pago
              </p>
              <p className="text-sm font-semibold text-gray-800 capitalize">
                {payment.metodo}
              </p>
            </div>
          </div>
        </div>

        {/* Indicador de hover */}
        <div
          className={`
          absolute bottom-0 left-0 right-0 h-1 
          bg-gradient-to-r from-green-500 via-green-300 to-green-200
          transition-all duration-300 ease-out
          ${isHovered ? "opacity-100" : "opacity-0"}
        `}
        />
      </div>
    </div>
  );
}
