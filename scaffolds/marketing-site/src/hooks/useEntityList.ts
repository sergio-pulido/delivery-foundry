import { useState, useEffect, useMemo, useCallback } from 'react';

interface UseEntityListOptions<T> {
  items: T[];
  loading: boolean;
  totalItems: number;
  itemsPerPage?: number;
  initialSearch?: string;
  initialFilters?: Record<string, string[]>;
  onSearch?: (query: string) => void;
  onFilter?: (filters: Record<string, string[]>) => void;
  onPageChange?: (page: number) => void;
}

interface UseEntityListReturn<T> {
  // State
  searchValue: string;
  activeFilters: Record<string, string[]>;
  currentPage: number;
  totalPages: number;
  
  // Computed values
  hasActiveFilters: boolean;
  startIndex: number;
  endIndex: number;
  
  // Actions
  handleSearchChange: (value: string) => void;
  handleFilterChange: (filters: Record<string, string[]>) => void;
  handlePageChange: (page: number) => void;
  handleClearFilters: () => void;
}

export default function useEntityList<T>({
  items: _items,
  loading: _loading,
  totalItems,
  itemsPerPage = 12,
  initialSearch = '',
  initialFilters = {},
  onSearch,
  onFilter,
  onPageChange
}: UseEntityListOptions<T>): UseEntityListReturn<T> {
  const [searchValue, setSearchValue] = useState(initialSearch);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>(initialFilters);
  const [currentPage, setCurrentPage] = useState(1);

  // Initialize filters from URL parameters on mount
  useEffect(() => {
    if (Object.keys(initialFilters).length > 0) {
      setActiveFilters(initialFilters);
      if (onFilter) {
        onFilter(initialFilters);
      }
    }
  }, [initialFilters, onFilter]); // Include dependencies

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(searchValue);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchValue, onSearch]);

  // Calculate pagination
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Check if there are active filters
  const hasActiveFilters = useMemo(() => {
    return Object.keys(activeFilters).length > 0 || searchValue.length > 0;
  }, [activeFilters, searchValue]);

  // Handlers
  const handleSearchChange = useCallback((value: string) => {
    setSearchValue(value);
    setCurrentPage(1);
  }, []);

  const handleFilterChange = useCallback((filters: Record<string, string[]>) => {
    setActiveFilters(filters);
    setCurrentPage(1);
    if (onFilter) {
      onFilter(filters);
    }
  }, [onFilter]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    if (onPageChange) {
      onPageChange(page);
    }
  }, [onPageChange]);

  const handleClearFilters = useCallback(() => {
    setSearchValue('');
    setActiveFilters({});
    setCurrentPage(1);
    if (onSearch) onSearch('');
    if (onFilter) onFilter({});
  }, [onSearch, onFilter]);

  return {
    // State
    searchValue,
    activeFilters,
    currentPage,
    totalPages,
    
    // Computed values
    hasActiveFilters,
    startIndex,
    endIndex,
    
    // Actions
    handleSearchChange,
    handleFilterChange,
    handlePageChange,
    handleClearFilters
  };
}
