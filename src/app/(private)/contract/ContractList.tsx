import { fetchGetActiveContracts } from "../../lib/data";
import ContractListClient from "../../components/ContractListClient";

export default async function ContractList() {
  const contracts = await fetchGetActiveContracts();

  return <ContractListClient contracts={contracts || []} />;
}
