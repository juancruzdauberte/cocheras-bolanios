import { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "./connection.db";
import {
  GetBrands,
  GetPaymentsContracts,
  GetContracts,
  GetVehicleType,
  CreateContract,
  Customer,
  GetParkingsAvailable,
  UpdateContract,
  UpdateCreateVehicle,
  CreatePayment,
  User,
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
  vehicle: UpdateCreateVehicle
): Promise<number> {
  try {
    const { domain, vehicle_brand, vehicleType } = vehicle;
    const [res] = await pool.execute<ResultSetHeader>(
      "INSERT INTO vehiculo(tipo_id, dominio, marca_id) VALUES(?, ?, ?)",
      [vehicleType, domain, vehicle_brand]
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
export async function fetchCreateCustomer(customer: Customer): Promise<number> {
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

export async function fetchCreateContract(
  contract: CreateContract
): Promise<number | null> {
  try {
    const { customer_id, parking, initDate, vehicle_id } = contract;
    const [rows] = await pool.execute<RowDataPacket[]>(
      "INSERT INTO contrato(cliente_id, cochera_id, vehiculo_id, fecha_inicio, estado) VALUES (?, ?, ?, ?, 'activo')",
      [customer_id, parking, vehicle_id, initDate]
    );
    if (rows.length === 0) {
      console.log("Error al obtener al crear el contacto");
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

export async function fetchGetActiveContracts() {
  try {
    const [rows] = await pool.execute<GetContracts[]>(
      "SELECT c.id, cl.nombre, cl.apellido, cl.telefono, cl.email, cl.dni, c.fecha_inicio, c.fecha_fin, c.estado, v.dominio, tv.tipo as tipo_vehiculo, mv.marca, ch.numero as numero_cochera  FROM contrato c  INNER JOIN cliente cl ON cl.id = c.cliente_id  INNER JOIN cochera ch ON ch.id = cochera_id INNER JOIN vehiculo v ON v.id = c.vehiculo_id INNER JOIN marca_vehiculo mv ON mv.id = v.marca_id INNER JOIN tipo_vehiculo tv ON tv.id = v.tipo_id WHERE c.estado = 'activo'"
    );

    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchGetContract(id: number) {
  try {
    const [[rows]] = await pool.execute<GetContracts[]>(
      "SELECT c.id, cl.id as cliente_id, ch.id as cochera_id, v.id as vehiculo_id, cl.nombre, cl.apellido, cl.telefono, cl.email, cl.dni, c.fecha_inicio, c.fecha_fin, c.estado, v.dominio, tv.tipo as tipo_vehiculo, mv.marca, mv.id as marca_id, tv.id as tipo_id,  ch.numero as numero_cochera  FROM contrato c  INNER JOIN cliente cl ON cl.id = c.cliente_id  INNER JOIN cochera ch ON ch.id = cochera_id INNER JOIN vehiculo v ON v.id = c.vehiculo_id INNER JOIN marca_vehiculo mv ON mv.id = v.marca_id INNER JOIN tipo_vehiculo tv ON tv.id = v.tipo_id WHERE c.id = ?",
      [id]
    );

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

    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchGetParkingAvailable() {
  try {
    const [rows] = await pool.execute<GetParkingsAvailable[]>(
      "SELECT c.id, c.numero FROM cochera c LEFT JOIN contrato ct ON c.id = ct.cochera_id AND ct.estado != 'finalizado' WHERE ct.id IS NULL;"
    );
    if (rows.length === 0) {
      console.log("Error al obtener los pagos del contrato");
    }

    return rows;
  } catch (error) {
    console.log(error);
  }
}

export async function fetchUpdateCustomer(
  customer: Customer
): Promise<number | null> {
  try {
    const { customer_id, name, surname, phone, email, dni } = customer;
    const values = [
      name ?? null,
      surname ?? null,
      phone ?? null,
      email ?? null,
      dni ?? null,
      customer_id ?? null,
    ];

    const [rows] = await pool.execute<ResultSetHeader>(
      "UPDATE cliente c SET c.nombre = ?, c.apellido = ?, c.telefono = ?, c.email = ?, c.dni = ?  WHERE c.id = ?",
      values
    );
    if (rows.affectedRows === 0) {
      console.log("Error al obtener los pagos del contrato");
      return null;
    }
    return customer_id ?? null;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function fetchUpdateContract(
  contract: UpdateContract
): Promise<number | null> {
  try {
    const { contract_id, endDate, initDate, state } = contract;
    const values = [
      initDate ?? null,
      endDate ?? null,
      state ?? null,
      contract_id ?? null,
    ];
    const [rows] = await pool.execute<ResultSetHeader>(
      "UPDATE contrato c SET c.fecha_inicio = ?, c.fecha_fin = ?, c.estado = ?  WHERE c.id = ?",
      values
    );
    if (rows.affectedRows === 0) {
      console.log("Error al obtener los pagos del contrato");
      return null;
    }
    return contract_id ?? null;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function fetchUpdateVehicle(
  customer: UpdateCreateVehicle
): Promise<number | null> {
  try {
    const { vehicle_brand, vehicle_id, domain, vehicleType } = customer;
    const values = [
      domain ?? null,
      vehicle_brand ?? null,
      vehicleType ?? null,
      vehicle_id ?? null,
    ];
    const [rows] = await pool.execute<ResultSetHeader>(
      "UPDATE vehiculo v SET v.dominio = ?, v.marca_id = ?, v.tipo_id = ?  WHERE v.id = ?",
      values
    );
    if (rows.affectedRows === 0) {
      console.log("Error al obtener los pagos del contrato");
    }

    return vehicle_id ?? null;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function fetchCreatePayment(
  payment: CreatePayment
): Promise<number | null> {
  try {
    const { contrato_id, mes, anio, monto, fecha_pago, metodo } = payment;

    const [rows] = await pool.execute<RowDataPacket[]>(
      "INSERT INTO pago(contrato_id, mes, anio, monto, fecha_pago, estado, metodo) VALUES (?, ?, ?, ?, ?, 'pagado', ?)",
      [contrato_id, mes, anio, monto, fecha_pago, metodo]
    );
    if (rows.length === 0) {
      console.log("Error al obtener los pagos del contrato");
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

export async function getUserByEmail(email: string): Promise<User | null> {
  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT * FROM usuario WHERE email = ?",
      [email]
    );

    if (rows.length === 0) return null;

    return rows[0] as User;
  } catch (error) {
    console.error("Error al obtener usuario:", error);
    throw error;
  }
}
