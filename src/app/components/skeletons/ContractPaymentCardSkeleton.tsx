export default function ContractPaymentCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-xl border-2 w-[380px] bg-gradient-to-br from-gray-50 to-gray-100 border-gray-100 shadow-md animate-pulse">
      <div className="relative p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gray-200 rounded-lg"></div>
            <div className="space-y-2">
              <div className="h-5 bg-gray-200 rounded w-32"></div>
              <div className="h-3 bg-gray-200 rounded w-24"></div>
            </div>
          </div>
          <div className="h-6 bg-gray-200 rounded-full w-20"></div>
        </div>

        {/* Divisor */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-3" />

        {/* Grid de información */}
        <div className="grid grid-cols-2 gap-3">
          {/* Monto */}
          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-white/40 shadow-sm space-y-2">
            <div className="h-3 bg-gray-200 rounded w-12"></div>
            <div className="h-6 bg-gray-200 rounded w-20"></div>
          </div>

          {/* Fecha */}
          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-white/40 shadow-sm space-y-2">
            <div className="h-3 bg-gray-200 rounded w-20"></div>
            <div className="h-5 bg-gray-200 rounded w-24"></div>
          </div>
        </div>

        {/* Método de pago */}
        <div className="mt-3 bg-white/60 backdrop-blur-sm rounded-lg p-2.5 border border-white/40 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-200 rounded-md"></div>
            <div className="space-y-1.5 flex-1">
              <div className="h-3 bg-gray-200 rounded w-24"></div>
              <div className="h-4 bg-gray-200 rounded w-28"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
