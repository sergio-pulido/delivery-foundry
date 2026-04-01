import { ReactNode } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface EntityGridProps<T> {
  items: T[];
  loading: boolean;
  totalItems: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  renderItem: (item: T) => ReactNode;
  itemsPerPage?: number;
  emptyMessage?: string;
  emptyDescription?: string;
  onClearFilters?: () => void;
  hasActiveFilters?: boolean;
}

export default function EntityGrid<T>({
  items,
  loading,
  totalItems,
  currentPage,
  totalPages,
  onPageChange,
  renderItem,
  itemsPerPage = 12,
  emptyMessage,
  emptyDescription,
  onClearFilters,
  hasActiveFilters = false
}: EntityGridProps<T>) {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-4">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <MagnifyingGlassIcon className="h-16 w-16 mx-auto" />
        </div>
        <h3 className="text-lg font-whyte-inktrap text-gray-900 mb-2">
          {emptyMessage || 'No items found'}
        </h3>
        <p className="text-gray-600 font-format-grotesk">
          {emptyDescription || 'Try adjusting the filters or search'}
        </p>
        {hasActiveFilters && onClearFilters && (
          <button
            onClick={onClearFilters}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-red-700 transition-colors font-format-grotesk-fett"
          >
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      {/* Results Info */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-gray-600 font-format-grotesk">
          {totalItems > 0 ? (
            `Showing ${startIndex + 1}-${Math.min(endIndex, totalItems)} of ${totalItems} items`
          ) : (
            'No items found'
          )}
        </p>
        {hasActiveFilters && (
          <p className="text-sm text-gray-500 font-format-grotesk">
            Active filters
          </p>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {items.map((item, index) => (
          <div key={index}>
            {renderItem(item)}
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeftIcon className="h-4 w-4 mr-1" />
              Previous
            </button>
            <span className="text-sm text-gray-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRightIcon className="h-4 w-4 ml-1" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
