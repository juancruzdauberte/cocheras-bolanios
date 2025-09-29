"use server";

import z from "zod";
import {
  fetchCreateContract,
  fetchCreateCustomer,
  fetchCreateVehicle,
  fetchGetCustomerByDni,
  fetchGetVehicleByDomain,
} from "./data";

export async function createContract(formData: FormData) {
  const CreateCustomerFormSchema = z.object({
    name: z.string(),
    surname: z.string(),
    phone: z.string().min(9).max(10),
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
    domain: z.string().min(6).max(8),
    vehicle_type: z.coerce.number(),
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
    vehicle_type: formData.get("vehicle_type"),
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
}
