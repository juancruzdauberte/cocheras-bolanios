export default function FormSkeleton({
  gridCols = 2,
  fieldsCount = 10,
  title = true,
  centered = false,
}: {
  gridCols?: 1 | 2 | 3;
  fieldsCount?: number;
  title?: boolean;
  centered?: boolean;
}) {
  const gridClass =
    gridCols === 1
      ? "grid-cols-1"
      : gridCols === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  const containerClass = centered
    ? "flex items-center justify-center p-4"
    : "p-4";

  return (
    <div className={containerClass}>
      <div className="w-full max-w-7xl rounded-xl border border-gray-200 bg-white shadow-xl p-8 animate-pulse">
        {title && (
          <>
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-6"></div>
            <div className="border-b border-gray-200 mb-6"></div>
          </>
        )}

        <div className={`grid gap-4 ${gridClass}`}>
          {[...Array(fieldsCount)].map((_, index) => (
            <div key={index} className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
              <div className="h-10 bg-gray-100 rounded-lg border border-gray-200"></div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center border-t border-gray-200 pt-6">
          <div className="h-10 bg-gray-200 rounded-lg w-40"></div>
        </div>
      </div>
    </div>
  );
}
