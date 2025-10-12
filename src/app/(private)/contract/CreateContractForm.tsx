import { createContract } from "../../lib/actions";
import {
  fetchGetBrands,
  fetchGetParkingAvailable,
  fetchGetVehicleType,
} from "../../lib/data";
import { ReusableForm, FormField } from "@/app/components/form";

export default async function CreateContractForm() {
  const parkingsAvailables = await fetchGetParkingAvailable();
  const brands = await fetchGetBrands();
  const vehiclesType = await fetchGetVehicleType();

  return (
    <ReusableForm
      action={createContract}
      title="Crear Nuevo Contrato"
      submitText="Crear contrato"
      gridCols={2}
      centered
    >
      <FormField
        type="text"
        name="name"
        label="Nombre"
        placeholder="Juan"
        required
      />

      <FormField
        type="text"
        name="surname"
        label="Apellido"
        placeholder="Pérez"
        required
      />

      <FormField
        type="text"
        name="phone"
        label="Teléfono"
        placeholder="3329123456"
        pattern="\d{10}"
        maxLength={10}
        title="El teléfono debe tener 10 dígitos"
        required
      />

      <FormField
        type="email"
        name="email"
        label="Email"
        placeholder="fulanito@gmail.com"
        required
      />

      <FormField
        type="text"
        name="dni"
        label="DNI"
        placeholder="12345678"
        pattern="\d{8}"
        maxLength={8}
        title="El DNI debe tener 8 dígitos"
        required
      />

      <FormField
        type="text"
        name="domain"
        label="Dominio"
        placeholder="AB123CD o ABC123"
        pattern="[a-z]{2,3}\d{3}[a-z]{0,2}"
        maxLength={7}
        title="El dominio debe tener formato válido (ej: AB123CD)"
        required
      />

      <FormField type="date" name="initDate" label="Fecha de inicio" required />

      <FormField
        type="select"
        name="vehicle_type"
        label="Tipo de vehículo"
        placeholder="Seleccionar tipo"
        options={
          vehiclesType?.map((vt) => ({
            value: vt.id,
            label: vt.tipo,
          })) || []
        }
        required
      />

      <FormField
        type="select"
        name="parking"
        label="Cochera"
        placeholder="Seleccionar cochera"
        options={
          parkingsAvailables?.map((p) => ({
            value: p.id,
            label: `Cochera ${p.numero}`,
          })) || []
        }
        required
      />

      <FormField
        type="select"
        name="vehicle_brand"
        label="Marca del vehículo"
        placeholder="Seleccionar marca"
        options={
          brands?.map((b) => ({
            value: b.id,
            label: b.marca,
          })) || []
        }
        required
      />
    </ReusableForm>
  );
}
