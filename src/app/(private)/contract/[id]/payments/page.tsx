import ContractPaymentsList from "./ContractPaymentsList";
type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ParkingPayments({ params }: Props) {
  const { id } = await params;
  return (
    <>
      <ContractPaymentsList id={Number(id)} />
    </>
  );
}
