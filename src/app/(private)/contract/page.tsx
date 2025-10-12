import { Suspense } from "react";
import CreateContractForm from "./CreateContractForm";
import { FormSkeleton } from "@/app/components/skeletons";

export default function ContractPage() {
  return (
    <section className="flex flex-col items-center">
      <Suspense fallback={<FormSkeleton />}>
        <CreateContractForm />
      </Suspense>
    </section>
  );
}
