import { Suspense } from "react";
import EditContractForm from "./EditContractForm";
import { EditContractFormSkeleton } from "@/app/components/skeletons";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ContractPage({ params }: Props) {
  const { id } = await params;
  return (
    <Suspense fallback={<EditContractFormSkeleton />}>
      <EditContractForm id={Number(id)} />;
    </Suspense>
  );
}
