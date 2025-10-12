"use client";

import { Contract } from "../lib/definitions";
import ContractCard from "./ContractCard";

type Props = {
  contracts: Contract[];
};

export default function ContractListClient({ contracts }: Props) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="space-y-3">
        {contracts
          ?.sort((a, b) => a.numero_cochera - b.numero_cochera)
          .map((contract) => (
            <ContractCard key={contract.id} contract={contract} />
          ))}
      </div>
    </section>
  );
}
