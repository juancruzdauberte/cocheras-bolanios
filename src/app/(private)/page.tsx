import { Suspense } from "react";
import ContractList from "./contract/ContractList";
import { ContractListSkeleton } from "@/app/components/skeletons";

export default function PrivatePage() {
  return (
    <div>
      <Suspense fallback={<ContractListSkeleton />}>
        <ContractList />
      </Suspense>
    </div>
  );
}
