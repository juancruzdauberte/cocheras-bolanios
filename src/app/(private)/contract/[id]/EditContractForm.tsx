import { updateContract } from "@/app/lib/actions";
import {
  fetchGetBrands,
  fetchGetContract,
  fetchGetVehicleType,
} from "@/app/lib/data";
import { formatDateToInput } from "@/app/utils/utils";
import Form from "next/form";

type Props = {
  id: number;
};

export default async function EditContractForm({ id }: Props) {
  const contract = await fetchGetContract(id);
  const brands = await fetchGetBrands();
  const vehicleTypes = await fetchGetVehicleType();
  const estados: ("activo" | "finalizado")[] = ["activo", "finalizado"];

  return (
    <div className="flex flex-col items-center gap-10">
      <h1 className="font-semibold text-2xl text-indigo-800 mt-10">
        Editar contrato: #ID {id}
      </h1>
      <Form className="flex flex-col gap-4 items-start" action={updateContract}>
        <input type="hidden" name="contract_id" value={contract?.id} />
        <input type="hidden" name="vehicle_id" value={contract?.vehiculo_id} />
        <input type="hidden" name="customer_id" value={contract?.cliente_id} />

        <div className="flex gap-10">
          <fieldset className="flex flex-col gap-3">
            <legend className="font-medium text-xl">Cliente</legend>

            <div className="flex flex-col mt-3">
              <label className="font-medium">Nombre: </label>
              <input
                type="text"
                name="name"
                defaultValue={contract?.nombre}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
              />
            </div>

            <div className="flex flex-col">
              <label className="font-medium">Apellido: </label>
              <input
                type="text"
                name="surname"
                defaultValue={contract?.apellido}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
              />
            </div>
            <div className="flex flex-col">
              <label className="font-medium">DNI: </label>
              <input
                type="text"
                name="dni"
                defaultValue={contract?.dni}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
                pattern="\d{8}"
                maxLength={8}
                title="El dni debe tener 8 dígitos"
              />
            </div>
            <div className="flex flex-col">
              <label className="font-medium">Teléfono: </label>
              <input
                type="text"
                name="phone"
                defaultValue={contract?.telefono}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
                pattern="\d{10}"
                maxLength={10}
                title="El teléfono debe tener 10 dígitos"
              />
            </div>
            <div className="flex flex-col">
              <label className="font-medium">Email: </label>
              <input
                type="email"
                name="email"
                defaultValue={contract?.email}
                className="border px-2 py-0.5 rounded-sm w-[250px]"
              />
            </div>
          </fieldset>

          {/* VEHÍCULO */}
          <fieldset className="flex flex-col gap-3">
            <legend className="font-medium text-xl">Vehículo</legend>
            <div className="flex flex-col mt-3">
              <label className="font-medium">Dominio: </label>
              <input
                type="text"
                name="domain"
                defaultValue={contract?.dominio}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
                pattern="\d{6,7}"
                maxLength={7}
                title="El dominio debe tener 6 o 7 dígitos"
              />
            </div>
            <div className="flex flex-col">
              <label className="font-medium">Marca: </label>
              <select
                name="brand"
                defaultValue={contract?.marca_id}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
              >
                {brands?.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.marca}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col">
              <label className="font-medium">Tipo de vehiculo: </label>
              <select
                name="vehicleType"
                defaultValue={contract?.tipo_id}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
              >
                {vehicleTypes?.map((vt) => (
                  <option key={vt.id} value={vt.id}>
                    {vt.tipo}
                  </option>
                ))}
              </select>
            </div>
          </fieldset>

          {/* CONTRATO */}
          <fieldset className="flex flex-col gap-3">
            <legend className="font-medium text-xl">Contrato</legend>
            <div className="flex flex-col mt-3">
              <label className="font-medium">Fecha inicio: </label>
              <input
                type="date"
                name="dateInit"
                defaultValue={formatDateToInput(contract?.fecha_inicio)}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
              />
            </div>
            <div className="flex flex-col">
              <label className="font-medium">Fecha fin: </label>
              <input
                type="date"
                name="endDate"
                defaultValue={formatDateToInput(contract?.fecha_fin)}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
              />
            </div>
            <div className="flex flex-col">
              <label className="font-medium">Estado: </label>
              <select
                name="state"
                defaultValue={contract?.estado}
                className="border px-2 py-0.5 rounded-sm w-[200px]"
              >
                {estados.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>
          </fieldset>
        </div>

        <button
          type="submit"
          className="mt-5 rounded-sm self-center border bg-indigo-700 text-white font-medium p-1 w-40 hover:bg-indigo-700/90 cursor-pointer"
        >
          Actualizar contrato
        </button>
      </Form>
    </div>
  );
}
