import CreateContractForm from "./CreateContractForm";

export default function ContractPage() {
  return (
    <section className="flex flex-col gap-7 items-center">
      <h1 className="text-center font-semibold text-3xl text-indigo-900">
        Crear contrato
      </h1>
      <CreateContractForm />
    </section>
  );
}
