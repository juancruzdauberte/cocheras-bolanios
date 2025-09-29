import { fetchGetActiveContracts } from "../lib/data";
import { Contract } from "../lib/definitions";
import ContractCard from "./ContractCard";

export default async function ContractList() {
  const contracts = await fetchGetActiveContracts();
  return (
    <section className="grid grid-cols-3 gap-5 px-20">
      {contracts
        ?.sort((a, b) => a.numero_cochera - b.numero_cochera)
        .map((c) => (
          <div key={c.id}>
            <ContractCard contract={c as Contract} />
          </div>
        ))}
    </section>
  );
}
