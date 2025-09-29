import { fetchGetContractPayments } from "@/app/lib/data";
import PaymentCard from "./PaymentCard";

export default async function PaymentsList({ id }: { id: number }) {
  const payments = await fetchGetContractPayments(id);
  return (
    <section className="flex flex-col gap-5">
      {payments?.map((p) => (
        <div key={p.id}>
          <PaymentCard payment={p} />
        </div>
      ))}
    </section>
  );
}
