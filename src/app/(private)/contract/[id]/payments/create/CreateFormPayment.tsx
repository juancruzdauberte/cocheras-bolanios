import { createPayment } from "@/app/lib/actions";
import { ReusableForm, FormField } from "@/app/components/form";

export default async function CreateFormPayment({ id }: { id: number }) {
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear + 1, currentYear + 2];

  const months = [
    { value: 1, label: "Enero" },
    { value: 2, label: "Febrero" },
    { value: 3, label: "Marzo" },
    { value: 4, label: "Abril" },
    { value: 5, label: "Mayo" },
    { value: 6, label: "Junio" },
    { value: 7, label: "Julio" },
    { value: 8, label: "Agosto" },
    { value: 9, label: "Septiembre" },
    { value: 10, label: "Octubre" },
    { value: 11, label: "Noviembre" },
    { value: 12, label: "Diciembre" },
  ];

  const paymentMethods = [
    { value: "efectivo", label: "Efectivo" },
    { value: "transferencia", label: "Transferencia" },
  ];

  return (
    <ReusableForm
      action={createPayment}
      title="Registrar Nuevo Pago"
      submitText="Guardar pago"
      gridCols={1}
      centered
      className="max-w-xl"
    >
      <input type="hidden" name="contrato_id" defaultValue={id} />

      <FormField
        type="select"
        name="anio"
        label="Año"
        options={years.map((year) => ({ value: year, label: year.toString() }))}
        required
      />

      <FormField
        type="select"
        name="mes"
        label="Mes"
        options={months}
        required
      />

      <FormField
        type="text"
        name="monto"
        label="Monto"
        placeholder="Ej: 15000"
        pattern="\d+"
        title="Solo números"
        required
      />

      <FormField
        type="select"
        name="metodo"
        label="Método de pago"
        options={paymentMethods}
        required
      />

      <FormField
        type="date"
        name="fecha_pago"
        label="Fecha de pago"
        required
      />
    </ReusableForm>
  );
}
