"use client";

import { CreditCard, Pencil, ChevronDown } from "lucide-react";
import { Contract } from "../lib/definitions";
import { useContractStore } from "../stores/contract.store";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ContractCard({ contract }: { contract: Contract }) {
  const { setSelectedContract } = useContractStore();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div
      className={`border border-gray-200 rounded-lg bg-white shadow-sm transition-all duration-300 ${
        isOpen
          ? "shadow-lg ring-2 ring-indigo-100 scale-[1.01]"
          : "hover:shadow-md hover:border-indigo-200"
      }`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Header - Always visible */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-5 transition-all duration-200 ${
          isOpen
            ? "bg-gradient-to-r from-indigo-50 to-purple-50"
            : "hover:bg-gray-50"
        }`}
      >
        <div className="flex items-center gap-6">
          {/* Número de Cochera */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-500 transition-all duration-200">
              Cochera
            </span>
            <div
              className={`relative transition-all duration-300 ${
                isOpen ? "scale-110" : isHovering ? "scale-105" : ""
              }`}
            >
              <span className="text-3xl font-bold text-indigo-600 relative z-10">
                {contract.numero_cochera}
              </span>
              <div
                className={`absolute inset-0 bg-indigo-100 rounded-full blur-sm transition-all duration-300 ${
                  isOpen ? "scale-150 opacity-50" : "scale-0 opacity-0"
                }`}
              ></div>
            </div>
          </div>

          {/* Separador */}
          <div
            className={`h-10 w-px bg-gray-300 transition-all duration-300 ${
              isOpen ? "bg-indigo-300 scale-y-125" : ""
            }`}
          ></div>

          {/* ID del Contrato */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-500">ID</span>
            <span
              className={`text-xl font-semibold text-gray-700 transition-all duration-200 ${
                isOpen ? "text-indigo-600" : ""
              }`}
            >
              #{contract.id}
            </span>
          </div>

          {/* Separador */}
          <div
            className={`h-10 w-px bg-gray-300 transition-all duration-300 ${
              isOpen ? "bg-indigo-300 scale-y-125" : ""
            }`}
          ></div>

          {/* Estado */}
          <div className="relative">
            <span
              className={`border-2 rounded-lg px-4 py-1.5 font-semibold capitalize text-sm transition-all duration-300 ${
                contract.estado === "activo"
                  ? "border-green-400 bg-green-100 text-green-700"
                  : "border-orange-400 bg-orange-100 text-orange-700"
              } ${isOpen ? "shadow-lg scale-105" : ""}`}
            >
              {contract.estado}
            </span>
            {contract.estado === "activo" && isOpen && (
              <span className="absolute inset-0 rounded-lg bg-green-400 animate-ping opacity-20"></span>
            )}
          </div>
        </div>

        {/* Chevron */}
        <div className="relative">
          <ChevronDown
            className={`w-6 h-6 text-gray-500 transition-all duration-500 ease-out ${
              isOpen ? "rotate-180 text-indigo-600 scale-110" : ""
            }`}
          />
          <div
            className={`absolute inset-0 bg-indigo-100 rounded-full transition-all duration-300 ${
              isOpen ? "scale-150 opacity-50" : "scale-0 opacity-0"
            }`}
          ></div>
        </div>
      </button>

      {/* Barra de progreso */}
      <div
        className={`h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-500 ease-out ${
          isOpen ? "w-full opacity-100" : "w-0 opacity-0"
        }`}
      ></div>

      {/* Accordion Content */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`p-6 transition-all duration-300 ${
            isOpen ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sección Cliente */}
            <div
              className={`space-y-4 transition-all duration-500 delay-75 ${
                isOpen
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-4"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
                <h3 className="text-lg font-bold text-gray-800">Cliente</h3>
              </div>
              <div className="space-y-3 pl-3 border-l-2 border-indigo-200">
                <div className="flex flex-col gap-1 group hover:translate-x-1 transition-transform duration-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Nombre Completo
                  </span>
                  <span className="text-base text-gray-900 font-medium">
                    {contract.nombre} {contract.apellido}
                  </span>
                </div>
                <div className="flex flex-col gap-1 group hover:translate-x-1 transition-transform duration-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    DNI
                  </span>
                  <span className="text-base text-gray-900 font-mono">
                    {contract.dni}
                  </span>
                </div>
                <div className="flex flex-col gap-1 group hover:translate-x-1 transition-transform duration-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Email
                  </span>
                  <span className="text-base text-gray-900 truncate">
                    {contract.email}
                  </span>
                </div>
                <div className="flex flex-col gap-1 group hover:translate-x-1 transition-transform duration-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Teléfono
                  </span>
                  <span className="text-base text-gray-900 font-mono">
                    {contract.telefono}
                  </span>
                </div>
              </div>
            </div>

            {/* Sección Vehículo */}
            <div
              className={`space-y-4 transition-all duration-500 delay-100 ${
                isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                <h3 className="text-lg font-bold text-gray-800">Vehículo</h3>
              </div>
              <div className="space-y-3 pl-3 border-l-2 border-purple-200">
                <div className="flex flex-col gap-1 group hover:translate-x-1 transition-transform duration-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Dominio
                  </span>
                  <span className="text-xl text-gray-900 font-mono font-bold uppercase bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
                    {contract.dominio}
                  </span>
                </div>
                <div className="flex flex-col gap-1 group hover:translate-x-1 transition-transform duration-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Tipo
                  </span>
                  <span className="text-base text-gray-900 capitalize font-medium">
                    {contract.tipo_vehiculo}
                  </span>
                </div>
                <div className="flex flex-col gap-1 group hover:translate-x-1 transition-transform duration-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Marca
                  </span>
                  <span className="text-base text-gray-900 font-medium">
                    {contract.marca}
                  </span>
                </div>
              </div>
            </div>

            {/* Sección Contrato */}
            <div
              className={`space-y-4 transition-all duration-500 delay-150 ${
                isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 bg-gradient-to-r from-pink-500 to-red-500 rounded-full"></div>
                <h3 className="text-lg font-bold text-gray-800">Contrato</h3>
              </div>
              <div className="space-y-3 pl-3 border-l-2 border-pink-200">
                <div className="flex flex-col gap-1 group hover:translate-x-1 transition-transform duration-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Fecha Inicio
                  </span>
                  <span className="text-base text-gray-900 font-medium">
                    {contract?.fecha_inicio?.toLocaleDateString("es-AR", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex flex-col gap-1 group hover:translate-x-1 transition-transform duration-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Fecha Fin
                  </span>
                  <span className="text-base text-gray-900 font-medium">
                    {contract?.fecha_fin
                      ? contract?.fecha_fin?.toLocaleDateString("es-AR", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })
                      : "Sin fecha de finalización"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Botones de Acción */}
          <div
            className={`flex items-center justify-end gap-4 mt-8 pt-6 border-t-2 border-gray-200 transition-all duration-500 delay-200 ${
              isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedContract(contract.id);
                router.push(`/contract/${contract.id}`);
              }}
              className="group relative flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-indigo-300 text-indigo-700 rounded-lg shadow-sm overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-md font-semibold"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 group-hover:translate-x-full transition-all duration-700 -translate-x-full"></div>

              <Pencil className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
              <span className="relative z-10">Editar Contrato</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/contract/${contract.id}/payments`);
              }}
              className="group relative flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-indigo-700 hover:to-purple-700 font-semibold"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 group-hover:translate-x-full transition-all duration-700 -translate-x-full"></div>

              <CreditCard className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
              <span className="relative z-10">Ver Pagos</span>

              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-lg animate-pulse"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
