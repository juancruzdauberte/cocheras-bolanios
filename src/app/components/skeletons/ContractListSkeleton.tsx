import ContractCardSkeleton from "./ContractCardSkeleton";

export default function ContractListSkeleton() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="space-y-3">
        {[...Array(8)].map((_, index) => (
          <ContractCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}
