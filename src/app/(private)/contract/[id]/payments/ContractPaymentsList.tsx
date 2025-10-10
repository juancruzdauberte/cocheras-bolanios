import { fetchGetContractPayments } from "@/app/lib/data";
import { Payment } from "@/app/lib/definitions";
import ContractPaymentCard from "./ContractPaymentCard";
import Link from "next/link";

export default async function ContractPaymentsList({ id }: { id: number }) {
  const payments = await fetchGetContractPayments(id);

  return (
    <section className="flex flex-col items-center">
      <h4 className="font-semibold text-2xl text-indigo-800">
        Pagos Contrato #{id}
      </h4>
      {payments?.length === 0 ? (
        <div className="min-h-screen flex flex-col gap-5 items-center">
          <p className="text-gray-500 italic ">
            Hasta la fecha no hay pagos registrados del contrato #{id}
          </p>
          <Link
            href={`/contract/${id}/payments/create`}
            className="justify-self-center border bg-indigo-700 text-white font-medium p-1 w-40 hover:bg-indigo-700/90 cursor-pointer rounded-sm"
          >
            Crear pago contrato
          </Link>
        </div>
      ) : (
        <section className="flex flex-col gap-4">
          {payments?.map((p: Payment) => (
            <div key={p.id}>
              <ContractPaymentCard payment={p} />
            </div>
          ))}
        </section>
      )}
    </section>
  );
}
