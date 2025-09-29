import PaymentsList from "./PaymentsList";
type Props = {
  params: {
    id: string;
  };
};

export default function ParkingPayments({ params }: Props) {
  const { id } = params;
  return (
    <>
      <PaymentsList id={Number(id)} />
    </>
  );
}
