import { fetchGetContractPayments } from "@/app/lib/data";
import ContractPaymentsClient from "./ContractPaymentsClient";
import { Suspense } from "react";
import { ContractPaymentsListSkeleton } from "@/app/components/skeletons";

export default async function ContractPaymentsList({ id }: { id: number }) {
  const payments = await fetchGetContractPayments(id);

  return (
    <Suspense fallback={<ContractPaymentsListSkeleton />}>
      <ContractPaymentsClient payments={payments || []} contractId={id} />;
    </Suspense>
  );
}
