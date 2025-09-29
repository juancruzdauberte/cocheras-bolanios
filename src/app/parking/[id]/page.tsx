import { fetchGetContract } from "@/app/lib/data";
import { formatDateToInput } from "@/app/utils/utils";

type Props = {
  params: {
    id: string;
  };
};
export default async function ParkingPage({ params }: Props) {
  const { id } = params;
  const contract = await fetchGetContract(Number(id));
  const estados: ("activo" | "finalizado")[] = ["activo", "finalizado"];
  const estadoActual = contract?.estado;
  return (
    <div>
      <form action="">
        <div>
          <label>Nombre: </label>
          <input type="text" value={contract?.nombre} />
        </div>
        <div>
          <label>Apellido: </label>
          <input type="text" value={contract?.apellido} />
        </div>
        <div>
          <label>DNI:</label>
          <input type="text" value={contract?.dni} />
        </div>
        <div>
          <label>Telefono: </label>
          <input type="text" value={contract?.telefono} />
        </div>
        <div>
          <label>Email: </label>
          <input type="text" value={contract?.email} />
        </div>
        <div>
          <label>Fecha inicio: </label>
          <input
            type="date"
            value={formatDateToInput(contract?.fecha_inicio)}
          />
        </div>

        <div>
          <label>Fecha fin: </label>
          <input type="date" value={formatDateToInput(contract?.fecha_fin)} />
        </div>

        <div>
          <label>Estado: </label>
          <select name="estado" defaultValue={estadoActual}>
            {estados.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </div>

        <button>Actualizar contrato</button>
      </form>
    </div>
  );
}
