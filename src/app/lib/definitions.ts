import { RowDataPacket } from "mysql2";

export type Customer = {
  customer_id?: number;
  name: string;
  surname: string;
  dni: string;
  email: string;
  phone: string;
};

export type Contract = {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
  email: string;
  telefono: string;
  fecha_inicio: Date;
  fecha_fin: Date | null;
  estado: "activo" | "finalizado";
  numero_cochera: number;
  marca: string;
  dominio: string;
  tipo_vehiculo: string;
};

export type CreateContract = {
  customer_id: number;
  vehicle_id: number;
  parking: number;
  initDate: Date;
};

export type UpdateContract = {
  contract_id: number;
  endDate: Date | null;
  state: string;
  initDate: Date;
};

export type UpdateCreateVehicle = {
  vehicle_id?: number;
  vehicle_brand: number;
  vehicleType: number;
  domain: string;
};

export interface GetContracts extends RowDataPacket {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
  email: string;
  telefono: string;
  fecha_inicio: Date;
  fecha_fin: Date | null;
  estado: "activo" | "finalizado";
  numero_cochera: number;
  marca: string;
  dominio: string;
  tipo_vehiculo: string;
  cochera_id: number;
  vehiculo_id: number;
  cliente_id: number;
  marca_id: number;
  tipo_id: number;
}
export type User = {
  id: string;
  email: string;
  rol: "usuario" | "administrador";
};

export type CreatePayment = {
  id?: number;
  contrato_id?: number;
  mes: number;
  anio: number;
  metodo: string;
  fecha_pago: Date;
  monto: number;
};

export type Payment = {
  id?: number;
  contrato_id?: number;
  mes: number;
  anio: number;
  metodo: "efectivo" | "transferencia";
  fecha_pago: Date;
  monto: number;
  estado: "pendiente" | "pagado" | "atrasado";
};
export interface GetPaymentsContracts extends RowDataPacket {
  id?: number;
  mes: number;
  anio: number;
  metodo: "efectivo" | "transferencia";
  fecha_pago: Date;
  monto: number;
  estado: "pendiente" | "pagado" | "atrasado";
}

export interface GetParkingsAvailable extends RowDataPacket {
  id?: number;
  numero: number;
}

export interface GetCustomer extends RowDataPacket {
  id?: number;
  nombre: string;
  apellido: string;
  dni: string;
  email: string;
  telefono: string;
}
export interface GetBrands extends RowDataPacket {
  id: number;
  marca: string;
}

export interface GetVehicleType extends RowDataPacket {
  id: number;
  tipo: string;
}
