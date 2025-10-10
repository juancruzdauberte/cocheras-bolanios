import Form from "next/form";
import { createContract } from "../../lib/actions";
import {
  fetchGetBrands,
  fetchGetParkingAvailable,
  fetchGetVehicleType,
} from "../../lib/data";

export default async function CreateContractForm() {
  const parkingsAvailables = await fetchGetParkingAvailable();
  const brands = await fetchGetBrands();
  const vehiclesType = await fetchGetVehicleType();

  return (
    <Form
      action={createContract}
      className="grid grid-cols-2 gap-5 items-center"
    >
      <div className="flex flex-col">
        <label className="font-medium">Nombre:</label>
        <input
          type="text"
          name="name"
          className="border px-2 py-1 rounded-sm w-[250px]"
          required
        />
      </div>
      <div className="flex flex-col">
        <label className="font-medium">Apellido:</label>
        <input
          type="text"
          name="surname"
          className="border px-2 py-1 rounded-sm w-[250px]"
          required
        />
      </div>
      <div className="flex flex-col">
        <label className="font-medium">Teléfono:</label>
        <input
          type="text"
          name="phone"
          className="border px-2 py-1 rounded-sm w-[250px]"
          pattern="\d{10}"
          maxLength={10}
          title="El teléfono debe tener 10 dígitos"
          placeholder="3329123456"
          required
        />
      </div>
      <div className="flex flex-col">
        <label className="font-medium">Email:</label>
        <input
          type="email"
          name="email"
          className="border px-2 py-1 rounded-sm w-[250px]"
          required
          placeholder="fulanito@gmail.com"
        />
      </div>
      <div className="flex flex-col">
        <label className="font-medium">DNI:</label>
        <input
          type="text"
          name="dni"
          className="border px-2 py-1 rounded-sm w-[250px]"
          pattern="\d{8}"
          maxLength={8}
          title="El dni debe tener 8 dígitos"
          placeholder="12345678"
          required
        />
      </div>
      <div className="flex flex-col">
        <label className="font-medium">Dominio: </label>
        <input
          type="text"
          name="domain"
          className="border px-2 py-1 rounded-sm w-[250px]"
          maxLength={7}
          pattern="\d{6,7}"
          title="El dominio debe tener 6 o 7 dígitos"
          required
          placeholder="AB123CD o ABC123"
        />
      </div>

      <div className="flex flex-col">
        <label className="font-medium">Fecha inicio: </label>
        <input
          type="date"
          name="initDate"
          className="border px-2 py-1 rounded-sm w-[250px]"
          required
        />
      </div>
      <div className="flex flex-col">
        <label className="font-medium">Tipo de vehiculo:</label>
        <select
          name="vehicle_type"
          className="border px-2 py-1 rounded-sm w-[250px]"
          required
        >
          <option value="">Seleccionar</option>
          {vehiclesType?.map((vt) => (
            <option key={vt.id} value={vt.id}>
              {vt.tipo}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col">
        <label className="font-medium">Cochera:</label>
        <select
          name="parking"
          className="border px-2 py-1 rounded-sm w-[250px]"
          required
        >
          <option value="">Seleccionar</option>
          {parkingsAvailables?.map((p) => (
            <option key={p.id} value={p.id}>
              {p.numero}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col">
        <label className="font-medium">Marca:</label>
        <select
          name="vehicle_brand"
          className="border px-2 py-1 rounded-sm w-[250px]"
          required
        >
          <option value="">Seleccionar</option>
          {brands?.map((b) => (
            <option key={b.id} value={b.id}>
              {b.marca}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="col-span-2 justify-self-center border bg-indigo-700 text-white font-medium p-1 w-40 hover:bg-indigo-700/90 cursor-pointer rounded-sm"
      >
        Crear contrato
      </button>
    </Form>
  );
}
