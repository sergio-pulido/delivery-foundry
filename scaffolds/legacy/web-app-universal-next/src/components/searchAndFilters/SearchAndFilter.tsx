'use client';

import { useState } from 'react';
import { MagnifyingGlassIcon, MicrophoneIcon, StarIcon } from '@heroicons/react/24/outline';

interface SearchAndFilterProps {
  title: string;
  filters: string[];
  onSearch: (query: string) => void;
  onFilterChange: (filter: string) => void;
  onViewAll: () => void;
}

export default function SearchAndFilter({
  title,
  filters,
  onSearch,
  onFilterChange,
  onViewAll
}: SearchAndFilterProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleFilterClick = (filter: string) => {
    const newFilters = activeFilters.includes(filter)
      ? activeFilters.filter(f => f !== filter)
      : [...activeFilters, filter];
    
    setActiveFilters(newFilters);
    onFilterChange(filter);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-whyte-inktrap text-gray-900">{title}</h2>
        <button
          onClick={onViewAll}
          className="px-4 py-2 bg-green-600 text-white text-sm font-format-grotesk-fett rounded-lg hover:bg-red-700 transition-colors"
        >
          Veure Tots
        </button>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-red-500 font-format-grotesk"
            placeholder={`Cercar ${title.toLowerCase()}...`}
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600"
            >
              <MicrophoneIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </form>

      {/* Filter Options */}
      <div className="flex flex-wrap items-center gap-4 mb-4">
        <div className="flex items-center space-x-4">
          <label className="flex items-center text-sm text-gray-600 font-format-grotesk">
            <input
              type="checkbox"
              className="mr-2 rounded border-gray-300 text-red-600 focus:ring-green-500"
            />
            <StarIcon className="h-4 w-4 mr-1" />
            Només Premium
          </label>
          <label className="flex items-center text-sm text-gray-600 font-format-grotesk">
            <input
              type="checkbox"
              className="mr-2 rounded border-gray-300 text-red-600 focus:ring-green-500"
            />
            Obert a tothom
          </label>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => handleFilterClick(filter)}
            className={`px-3 py-1 text-sm font-format-grotesk-fett rounded-full transition-colors ${
              activeFilters.includes(filter)
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}
