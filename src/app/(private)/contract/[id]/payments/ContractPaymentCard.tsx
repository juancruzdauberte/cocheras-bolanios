import { Payment } from "@/app/lib/definitions";

export default function ContractPaymentCard({ payment }: { payment: Payment }) {
  const estadoClasses = {
    pendiente: "text-yellow-600 bg-yellow-100",
    pagado: "text-green-600 bg-green-100",
    atrasado: "text-red-600 bg-red-100",
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg  shadow-md bg-white hover:bg-gray-50 transition max-w-md">
      <div>
        <p className="text-sm font-semibold text-gray-800">
          {payment.mes}/{payment.anio}
        </p>
        <p className="text-xs text-gray-500">{payment.metodo}</p>
      </div>

      <div className="text-sm font-medium text-gray-700">${payment.monto}</div>

      <div className="text-sm font-medium text-gray-700">
        {payment.fecha_pago.toLocaleDateString()}
      </div>
      <div className="text-sm font-medium text-gray-700">{payment.metodo}</div>
      <span
        className={`text-xs px-2 py-0.5 rounded-sm font-medium ${
          estadoClasses[payment.estado]
        }`}
      >
        {payment.estado}
      </span>
    </div>
  );
}
