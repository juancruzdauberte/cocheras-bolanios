export default function EditContractFormSkeleton() {
  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-full max-w-7xl rounded-xl border border-gray-200 bg-white shadow-xl p-8 animate-pulse">
        {/* Title */}
        <div className="mb-6 border-b border-gray-200 pb-4">
          <div className="h-8 bg-gray-200 rounded w-48 mx-auto"></div>
        </div>

        {/* Three Column Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Column 1 - Cliente */}
          <div className="space-y-4 border border-gray-200 rounded-lg p-4">
            <div className="h-6 bg-gray-200 rounded w-40 mb-4"></div>
            {[...Array(5)].map((_, index) => (
              <div key={index} className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-10 bg-gray-100 rounded-lg border border-gray-200"></div>
              </div>
            ))}
          </div>

          {/* Column 2 - Vehículo */}
          <div className="space-y-4 border border-gray-200 rounded-lg p-4">
            <div className="h-6 bg-gray-200 rounded w-40 mb-4"></div>
            {[...Array(3)].map((_, index) => (
              <div key={index} className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-10 bg-gray-100 rounded-lg border border-gray-200"></div>
              </div>
            ))}
          </div>

          {/* Column 3 - Contrato */}
          <div className="space-y-4 border border-gray-200 rounded-lg p-4">
            <div className="h-6 bg-gray-200 rounded w-40 mb-4"></div>
            {[...Array(3)].map((_, index) => (
              <div key={index} className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-10 bg-gray-100 rounded-lg border border-gray-200"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6 flex justify-center border-t border-gray-200 pt-6">
          <div className="h-10 bg-gray-200 rounded-lg w-40"></div>
        </div>
      </div>
    </div>
  );
}
