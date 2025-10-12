import { updateContract } from "@/app/lib/actions";
import {
  fetchGetBrands,
  fetchGetContract,
  fetchGetVehicleType,
} from "@/app/lib/data";
import { formatDateToInput } from "@/app/utils/utils";
import { ReusableForm, FormField, FormFieldset } from "@/app/components/form";

type Props = {
  id: number;
};

export default async function EditContractForm({ id }: Props) {
  const contract = await fetchGetContract(id);
  const brands = await fetchGetBrands();
  const vehicleTypes = await fetchGetVehicleType();
  const estados: ("activo" | "finalizado")[] = ["activo", "finalizado"];

  return (
    <ReusableForm
      action={updateContract}
      title={`Editar Contrato #${id}`}
      submitText="Actualizar contrato"
      gridCols={1}
      centered
    >
      <input type="hidden" name="contract_id" value={contract?.id} />
      <input type="hidden" name="vehicle_id" value={contract?.vehiculo_id} />
      <input type="hidden" name="customer_id" value={contract?.cliente_id} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <FormFieldset legend="Información del Cliente">
          <FormField
            type="text"
            name="name"
            label="Nombre"
            defaultValue={contract?.nombre}
          />

          <FormField
            type="text"
            name="surname"
            label="Apellido"
            defaultValue={contract?.apellido}
          />

          <FormField
            type="text"
            name="dni"
            label="DNI"
            defaultValue={contract?.dni}
            pattern="\d{8}"
            maxLength={8}
            title="El DNI debe tener 8 dígitos"
          />

          <FormField
            type="text"
            name="phone"
            label="Teléfono"
            defaultValue={contract?.telefono}
            pattern="\d{10}"
            maxLength={10}
            title="El teléfono debe tener 10 dígitos"
          />

          <FormField
            type="email"
            name="email"
            label="Email"
            defaultValue={contract?.email}
          />
        </FormFieldset>

        <FormFieldset legend="Información del Vehículo">
          <FormField
            type="text"
            name="domain"
            label="Dominio"
            defaultValue={contract?.dominio}
            pattern="[a-z]{2,3}\d{3}[a-z]{0,2}"
            maxLength={7}
            title="El dominio debe tener formato válido"
          />

          <FormField
            type="select"
            name="brand"
            label="Marca"
            defaultValue={contract?.marca_id}
            options={
              brands?.map((b) => ({
                value: b.id,
                label: b.marca,
              })) || []
            }
          />

          <FormField
            type="select"
            name="vehicleType"
            label="Tipo de vehículo"
            defaultValue={contract?.tipo_id}
            options={
              vehicleTypes?.map((vt) => ({
                value: vt.id,
                label: vt.tipo,
              })) || []
            }
          />
        </FormFieldset>

        <FormFieldset legend="Información del Contrato">
          <FormField
            type="date"
            name="dateInit"
            label="Fecha de inicio"
            defaultValue={formatDateToInput(contract?.fecha_inicio)}
          />

          <FormField
            type="date"
            name="endDate"
            label="Fecha de fin"
            defaultValue={formatDateToInput(contract?.fecha_fin)}
          />

          <FormField
            type="select"
            name="state"
            label="Estado del contrato"
            defaultValue={contract?.estado}
            options={estados.map((e) => ({
              value: e,
              label: e.charAt(0).toUpperCase() + e.slice(1),
            }))}
          />
        </FormFieldset>
      </div>
    </ReusableForm>
  );
}
