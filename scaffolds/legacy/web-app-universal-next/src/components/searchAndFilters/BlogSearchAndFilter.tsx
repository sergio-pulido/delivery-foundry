'use client';

interface BlogSearchAndFilterProps {
  categories: string[];
  currentCategory: string;
  currentSearch: string;
  currentTags: string[];
  currentFeatured: boolean;
}

export default function BlogSearchAndFilter({ 
  categories, 
  currentCategory, 
  currentSearch, 
  currentTags, 
  currentFeatured 
}: BlogSearchAndFilterProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Search & Filter Posts</h2>
      
      {/* Search Bar */}
      <form method="GET" className="mb-6">
        <div className="relative">
          <input
            type="text"
            name="search"
            defaultValue={currentSearch}
            className="block w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Search posts about forests, conservation, sustainability..."
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {/* Filters */}
      <div className="space-y-4">
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select 
            name="category" 
            defaultValue={currentCategory}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
            onChange={(e) => {
              const url = new URL(window.location.href);
              if (e.target.value) {
                url.searchParams.set('category', e.target.value);
              } else {
                url.searchParams.delete('category');
              }
              window.location.href = url.toString();
            }}
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Featured Filter */}
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={currentFeatured}
              onChange={(e) => {
                const url = new URL(window.location.href);
                if (e.target.checked) {
                  url.searchParams.set('featured', 'true');
                } else {
                  url.searchParams.delete('featured');
                }
                window.location.href = url.toString();
              }}
              className="mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
            />
            <span className="text-sm text-gray-700">Featured posts only</span>
          </label>
        </div>

        {/* Clear Filters */}
        {(currentSearch || currentCategory || currentFeatured) && (
          <div>
            <a
              href="/blog"
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Clear All Filters
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
