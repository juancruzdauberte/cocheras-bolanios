export default function ContractCardExpandedSkeleton() {
  return (
    <div className="border border-gray-200 rounded-lg bg-white shadow-sm animate-pulse">
      {/* Header */}
      <div className="w-full flex items-center justify-between p-4 border-b border-gray-200">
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

      {/* Expanded Content */}
      <div className="px-4 pb-4 pt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Cliente */}
          <div className="space-y-3">
            <div className="h-6 bg-gray-200 rounded w-20 pb-2"></div>
            <div className="space-y-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-1">
                  <div className="h-3 bg-gray-200 rounded w-24"></div>
                  <div className="h-4 bg-gray-100 rounded w-full"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Vehículo */}
          <div className="space-y-3">
            <div className="h-6 bg-gray-200 rounded w-20 pb-2"></div>
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="space-y-1">
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                  <div className="h-4 bg-gray-100 rounded w-full"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Contrato */}
          <div className="space-y-3">
            <div className="h-6 bg-gray-200 rounded w-24 pb-2"></div>
            <div className="space-y-2">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="space-y-1">
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                  <div className="h-4 bg-gray-100 rounded w-full"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
          <div className="h-10 bg-gray-200 rounded-lg w-40"></div>
          <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
        </div>
      </div>
    </div>
  );
}
