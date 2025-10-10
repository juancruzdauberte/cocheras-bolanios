"use server";

import z from "zod";
import {
  fetchCreateContract,
  fetchCreateCustomer,
  fetchCreatePayment,
  fetchCreateVehicle,
  fetchGetCustomerByDni,
  fetchGetVehicleByDomain,
  fetchUpdateContract,
  fetchUpdateCustomer,
  fetchUpdateVehicle,
} from "./data";
import { redirect } from "next/navigation";

export async function createContract(formData: FormData) {
  const CreateCustomerFormSchema = z.object({
    name: z.string(),
    surname: z.string(),
    phone: z.string(),
    dni: z.string().min(7).max(8),
    email: z.string(),
  });

  const CreateContractFormSchema = z.object({
    parking: z.coerce.number(),
    initDate: z.coerce.date(),
    vehicle_id: z.coerce.number(),
    customer_id: z.coerce.number(),
  });

  const CreateVehicleFormSchema = z.object({
    domain: z.string(),
    vehicleType: z.coerce.number(),
    vehicle_brand: z.coerce.number(),
  });

  const customer = CreateCustomerFormSchema.parse({
    name: formData.get("name"),
    surname: formData.get("surname"),
    phone: formData.get("phone"),
    dni: formData.get("dni"),
    email: formData.get("email"),
  });
  const vehicle = CreateVehicleFormSchema.parse({
    domain: formData.get("domain"),
    vehicleType: formData.get("vehicle_type"),
    vehicle_brand: formData.get("vehicle_brand"),
  });

  let customer_id = await fetchGetCustomerByDni(customer.dni);
  if (!customer_id) {
    customer_id = await fetchCreateCustomer(customer);
  }
  let vehicle_id = await fetchGetVehicleByDomain(vehicle.domain);

  if (!vehicle_id) {
    vehicle_id = await fetchCreateVehicle(vehicle);
  }

  const contract = CreateContractFormSchema.parse({
    vehicle_id,
    customer_id,
    parking: formData.get("parking"),
    initDate: formData.get("initDate"),
  });

  await fetchCreateContract(contract);
  redirect(`/`);
}

export async function updateContract(formData: FormData) {
  const UpdateCustomerFormSchema = z.object({
    name: z.string(),
    surname: z.string(),
    phone: z.string(),
    dni: z.string(),
    email: z.string(),
    customer_id: z.coerce.number(),
  });

  const UpdateContractFormSchema = z.object({
    contract_id: z.coerce.number(),
    initDate: z.coerce.date(),
    endDate: z.coerce.date().nullable(),
    state: z.string(),
  });

  const UpdateVehicleFormSchema = z.object({
    domain: z.string(),
    vehicle_id: z.coerce.number(),
    vehicle_brand: z.coerce.number(),
    vehicleType: z.coerce.number(),
  });

  const customer = UpdateCustomerFormSchema.parse({
    name: formData.get("name"),
    surname: formData.get("surname"),
    phone: formData.get("phone"),
    dni: formData.get("dni"),
    email: formData.get("email"),
    customer_id: formData.get("customer_id"),
  });

  const vehicle = UpdateVehicleFormSchema.parse({
    domain: formData.get("domain"),
    vehicle_id: formData.get("vehicle_id"),
    vehicle_brand: formData.get("brand"),
    vehicleType: formData.get("vehicleType"),
  });

  const contract = UpdateContractFormSchema.parse({
    contract_id: formData.get("contract_id"),
    initDate: formData.get("initDate"),
    endDate: formData.get("endDate")
      ? new Date(formData.get("endDate") as string)
      : null,
    state: formData.get("state"),
  });

  await fetchUpdateContract(contract);
  await fetchUpdateCustomer(customer);
  await fetchUpdateVehicle(vehicle);

  redirect(`/`);
}

export async function createPayment(formData: FormData) {
  const CreateContractPaymentSchema = z.object({
    anio: z.coerce.number(),
    mes: z.coerce.number(),
    monto: z.coerce.number(),
    metodo: z.string(),
    fecha_pago: z.coerce.date(),
    contrato_id: z.coerce.number(),
  });

  const payment = CreateContractPaymentSchema.parse({
    anio: formData.get("anio"),
    mes: formData.get("mes"),
    monto: formData.get("monto"),
    metodo: formData.get("metodo"),
    fecha_pago: formData.get("fecha_pago"),
    contrato_id: formData.get("contrato_id"),
  });

  await fetchCreatePayment(payment);
}
