import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "./connection.db";
import {
  CreateCustomer,
  GetBrands,
  GetCustomer,
  GetParkingsAvailable,
  GetPaymentsContracts,
  GetContracts,
  GetVehicleType,
  CreateContract,
  CreateVehicle,
} from "./definitions";

export async function fetchCreateBrand(brand: string) {
  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "INSERT INTO marca_vehiculo(marca) VALUES(?)",
      [brand]
    );
    if (rows.length === 0) {
      console.log("Error al insertar la marca");
    }
  } catch (error) {
    console.log(error);
  }
}

export async function fetchGetBrands() {
  try {
    const [rows] = await pool.execute<GetBrands[]>(
      "SELECT * FROM marca_vehiculo"
    );
    if (rows.length === 0) {
      console.log("Error al obtener las marcas");
    }

    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchGetVehicleType() {
  try {
    const [rows] = await pool.execute<GetVehicleType[]>(
      "SELECT * FROM tipo_vehiculo"
    );
    if (rows.length === 0) {
      console.log("Error al obtener los tipos de vehiculos");
    }

    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchCreateVehicle(
  vehicle: CreateVehicle
): Promise<number> {
  try {
    const { domain, vehicle_brand, vehicle_type } = vehicle;
    const [res] = await pool.execute<ResultSetHeader>(
      "INSERT INTO vehiculo(tipo_id, dominio, marca_id) VALUES(?, ?, ?)",
      [vehicle_type, domain, vehicle_brand]
    );
    if (res.affectedRows === 0) {
      console.log("Error al insertar la marca");
    }

    return res.insertId;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function fetchGetVehicleByDomain(
  domain: string
): Promise<number | null> {
  try {
    const [res] = await pool.execute<RowDataPacket[]>(
      "SELECT id FROM vehiculo v WHERE v.dominio = ?",
      [domain]
    );
    if (res.length === 0) {
      console.log("Error al insertar la marca");
    }

    if (res.length > 0) {
      return res[0].id;
    }

    return null;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
export async function fetchCreateCustomer(
  customer: CreateCustomer
): Promise<number> {
  try {
    const { phone, surname, email, name, dni } = customer;
    const [res] = await pool.execute<ResultSetHeader>(
      "INSERT INTO cliente(nombre, apellido, dni, email, telefono) VALUES(?, ?, ?, ?, ?)",
      [name, surname, dni, email, phone]
    );
    if (res.affectedRows === 0) {
      console.log("Error al crear el cliente");
    }

    return res.insertId;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function fetchGetCustomerByDni(
  dni: string
): Promise<number | null> {
  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT id FROM cliente WHERE dni = ? ",
      [dni]
    );
    if (rows.length === 0) {
      console.log("Error al obtener a los clientes");
    }
    if (rows.length > 0) {
      return rows[0].id;
    }
    return null;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function fetchGetCustomers() {
  try {
    const [rows] = await pool.execute<GetCustomer[]>("SELECT * FROM cliente");
    if (rows.length === 0) {
      console.log("Error al obtener a los clientes");
    }
    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchCreateContract(contract: CreateContract) {
  try {
    const { customer_id, parking, initDate, vehicle_id } = contract;
    const [rows] = await pool.execute<RowDataPacket[]>(
      "INSERT INTO contrato(cliente_id, cochera_id, vehiculo_id, fecha_inicio, estado) VALUES (?, ?, ?, ?, 'activo')",
      [customer_id, parking, vehicle_id, initDate]
    );
    if (rows.length === 0) {
      console.log("Error al obtener al crear el contacto");
    }
    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchGetActiveContracts() {
  try {
    const [rows] = await pool.execute<GetContracts[]>(
      "SELECT c.id, cl.nombre, cl.apellido, cl.telefono, cl.email, cl.dni, c.fecha_inicio, c.fecha_fin, c.estado, v.dominio, tv.tipo as tipo_vehiculo, mv.marca, ch.numero as numero_cochera  FROM contrato c  INNER JOIN cliente cl ON cl.id = c.cliente_id  INNER JOIN cochera ch ON ch.id = cochera_id INNER JOIN vehiculo v ON v.id = c.vehiculo_id INNER JOIN marca_vehiculo mv ON mv.id = v.marca_id INNER JOIN tipo_vehiculo tv ON tv.id = v.tipo_id WHERE c.estado = 'activo'"
    );
    if (rows.length === 0) {
      console.log("Error al obtener los contratos activos");
    }
    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchGetContract(id: number) {
  try {
    const [[rows]] = await pool.execute<GetContracts[]>(
      "SELECT c.id, cl.nombre, cl.apellido, cl.telefono, cl.email, cl.dni, c.fecha_inicio, c.fecha_fin, c.estado, ch.numero as numero_cochera  FROM contrato c  INNER JOIN cliente cl ON cl.id = c.cliente_id  INNER JOIN cochera ch ON ch.id = cochera_id WHERE c.id = ?",
      [id]
    );
    if (rows.length === 0) {
      console.log("Error al obtener los contratos activos");
    }
    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchGetContractPayments(contractId: number) {
  try {
    const [rows] = await pool.execute<GetPaymentsContracts[]>(
      "SELECT p.id, p.anio, p.mes, p.monto, p.estado, p.fecha_pago, p.metodo FROM pago p WHERE contrato_id = ?",
      [contractId]
    );
    if (rows.length === 0) {
      console.log("Error al obtener los pagos del contrato");
    }
    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchGetParkingAvailable() {
  try {
    const [rows] = await pool.execute<GetParkingsAvailable[]>(
      "SELECT c.id, c.numero FROM cochera c LEFT JOIN contrato ct ON c.id = ct.cochera_id AND ct.fecha_fin IS NULL WHERE ct.id IS NULL;"
    );
    if (rows.length === 0) {
      console.log("Error al obtener los pagos del contrato");
    }
    return rows;
  } catch (error) {
    console.log(error);
  }
}
