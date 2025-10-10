import CreateFormPayment from "./CreateFormPayment";
type Props = {
  params: Promise<{
    id: string;
  }>;
};
export default async function CreatePaymentPage({ params }: Props) {
  const { id } = await params;
  return <CreateFormPayment id={Number(id)} />;
}
