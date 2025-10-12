import { Suspense } from "react";
import CreateFormPayment from "./CreateFormPayment";
import { FormSkeleton } from "@/app/components/skeletons";
type Props = {
  params: Promise<{
    id: string;
  }>;
};
export default async function CreatePaymentPage({ params }: Props) {
  const { id } = await params;
  return (
    <Suspense fallback={<FormSkeleton />}>
      <CreateFormPayment id={Number(id)} />;
    </Suspense>
  );
}
