"use client";

import { CreditCard, Pencil } from "lucide-react";
import { Contract } from "../lib/definitions";
import { useContractStore } from "../stores/contract.store";
import { useRouter } from "next/navigation";

export default function ContractCard({ contract }: { contract: Contract }) {
  const { setSelectedContract } = useContractStore();
  const router = useRouter();

  return (
    <div className="relative group max-w-[400px] mx-auto">
      <section className="p-6 rounded-2xl shadow-lg bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-300 cursor-pointer space-y-3">
        <div className="space-y-3">
          <div className="flex justify-between">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Cochera {contract.numero_cochera}
            </h2>
            <span className="text-xs text-gray-400">ID: #{contract.id}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Fecha Inicio:</span>
            <span>{contract?.fecha_inicio?.toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Fecha Fin:</span>
            <span>
              {contract?.fecha_fin
                ? contract?.fecha_fin?.toLocaleDateString()
                : "Sin fecha"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Estado:</span>
            <span
              className={`border rounded-sm px-1 font-medium capitalize text-sm ${
                contract.estado === "activo"
                  ? "border-green-400 bg-green-100 text-green-500"
                  : "border-orange-400 bg-orange-100 text-orange-500"
              }`}
            >
              {contract?.estado}
            </span>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* === CLIENTE === */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Cliente</h3>
          <div className="flex justify-between">
            <span className="font-medium">Nombre:</span>
            <span>
              {contract?.nombre} {contract?.apellido}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">DNI:</span>
            <span>{contract?.dni}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Email:</span>
            <span className="truncate max-w-[200px]">{contract?.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Teléfono:</span>
            <span>{contract?.telefono}</span>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* === VEHÍCULO === */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Vehículo</h3>
          <div className="flex justify-between">
            <span className="font-medium">Dominio:</span>
            <span>{contract?.dominio}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Tipo:</span>
            <span>{contract?.tipo_vehiculo}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Marca:</span>
            <span>{contract?.marca}</span>
          </div>
        </div>
      </section>

      {/* Overlay con botones */}
      <div className="absolute inset-0 flex items-center justify-center gap-4 bg-indigo-50/30 bg-opacity-50 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300">
        <button
          onClick={() => {
            setSelectedContract(contract.id);
            router.push(`/parking/${contract.id}`);
          }}
          className="flex items-center gap-2 px-2 py-1 bg-white rounded-lg shadow hover:bg-indigo-100 transition cursor-pointer"
        >
          <Pencil className="w-5 h-5 text-indigo-800" />
          Editar
        </button>

        <button
          onClick={() => router.push(`/parking/payments/${contract.id}`)}
          className="flex items-center gap-2 px-2 py-1 bg-white rounded-lg shadow hover:bg-indigo-100 transition cursor-pointer"
        >
          <CreditCard className="w-5 h-5 text-indigo-800" />
          Pagos
        </button>
      </div>
    </div>
  );
}
