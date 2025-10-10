import EditContractForm from "./EditContractForm";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ContractPage({ params }: Props) {
  const { id } = await params;
  return <EditContractForm id={Number(id)} />;
}
