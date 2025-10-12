export default function ContractCardSkeleton() {
  return (
    <div className="border border-gray-200 rounded-lg bg-white shadow-sm animate-pulse">
      {/* Header */}
      <div className="w-full flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-4 bg-gray-200 rounded w-16"></div>
            <div className="h-8 bg-gray-200 rounded w-12"></div>
          </div>
          <div className="h-8 w-px bg-gray-300"></div>
          <div className="flex items-center gap-2">
            <div className="h-4 bg-gray-200 rounded w-8"></div>
            <div className="h-6 bg-gray-200 rounded w-12"></div>
          </div>
          <div className="h-8 w-px bg-gray-300"></div>
          <div className="h-7 bg-gray-200 rounded-md w-20"></div>
        </div>

        <div className="w-5 h-5 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
}
