import { createContract } from "../lib/actions";
import {
  fetchGetBrands,
  fetchGetParkingAvailable,
  fetchGetVehicleType,
} from "../lib/data";

export default async function CreateContractForm() {
  const parkingsAvailables = await fetchGetParkingAvailable();
  const brands = await fetchGetBrands();
  const vehiclesType = await fetchGetVehicleType();

  return (
    <form action={createContract} className="flex flex-col gap-5">
      <div className="flex flex-col">
        <label>Nombre</label>
        <input type="text" name="name" />
      </div>
      <div className="flex flex-col">
        <label>Apellido</label>
        <input type="text" name="surname" />
      </div>
      <div className="flex flex-col">
        <label>Telefono</label>
        <input type="text" name="phone" />
      </div>
      <div className="flex flex-col">
        <label>Email</label>
        <input type="text" name="email" />
      </div>
      <div className="flex flex-col">
        <label>DNI</label>
        <input type="text" name="dni" />
      </div>
      <div className="flex flex-col">
        <label>Dominio: </label>
        <input type="text" name="domain" />
      </div>

      <div className="flex flex-col">
        <label>Fecha inicio: </label>
        <input type="date" name="initDate" />
      </div>
      <div className="flex flex-col">
        <label>Tipo de vehiculo:</label>
        <select name="vehicle_type">
          {vehiclesType?.map((vt) => (
            <option key={vt.id} value={vt.id}>
              {vt.tipo}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col">
        <label>Cochera:</label>
        <select name="parking">
          {parkingsAvailables?.map((p) => (
            <option key={p.id} value={p.id}>
              {p.numero}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col">
        <label>Marca:</label>
        <select name="vehicle_brand">
          {brands?.map((b) => (
            <option key={b.id} value={b.id}>
              {b.marca}
            </option>
          ))}
        </select>
      </div>
      <button type="submit">Crear cliente</button>
    </form>
  );
}
