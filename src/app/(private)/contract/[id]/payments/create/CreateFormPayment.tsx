import { createPayment } from "@/app/lib/actions";
import Form from "next/form";

export default async function CreateFormPayment({ id }: { id: number }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <Form
        className="w-full max-w-md flex flex-col gap-6 rounded-2xl border bg-white p-8 shadow-md"
        action={createPayment}
      >
        <input type="hidden" name="contrato_id" defaultValue={id} />

        <h2 className="text-center text-2xl font-semibold text-indigo-800">
          Crear Pago
        </h2>

        <div className="flex flex-col gap-2">
          <label className="font-medium">Año</label>
          <select
            name="anio"
            required
            className="rounded-md border px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value={2025}>2025</option>
            <option value={2026}>2026</option>
            <option value={2027}>2027</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-medium">Mes</label>
          <select
            name="mes"
            required
            className="rounded-md border px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value={1}>Enero</option>
            <option value={2}>Febrero</option>
            <option value={3}>Marzo</option>
            <option value={4}>Abril</option>
            <option value={5}>Mayo</option>
            <option value={6}>Junio</option>
            <option value={7}>Julio</option>
            <option value={8}>Agosto</option>
            <option value={9}>Septiembre</option>
            <option value={10}>Octubre</option>
            <option value={11}>Noviembre</option>
            <option value={12}>Diciembre</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">Monto</label>
          <input
            type="text"
            required
            name="monto"
            placeholder="Ej: 15000"
            className="rounded-md border px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">Método</label>
          <select
            name="metodo"
            required
            className="rounded-md border px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="efectivo">Efectivo</option>
            <option value="transferencia">Transferencia</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">Fecha pago</label>
          <input
            type="date"
            required
            name="fecha_pago"
            className="rounded-md border px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-indigo-700 px-4 py-2 font-medium text-white transition-colors hover:bg-indigo-600"
        >
          Guardar pago
        </button>
      </Form>
    </div>
  );
}
