
import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <i className={`fas fa-search ${isLoading ? 'fa-spin text-blue-500' : 'text-gray-400'} group-focus-within:text-blue-500 transition-colors`}></i>
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-24 py-4 text-lg border border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none"
          placeholder="Search for cheap, reliable products (e.g. 'Mechanical Keyboard', 'Noise Cancelling Headphones')..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center gap-2"
        >
          {isLoading ? 'Hunting...' : 'Find Deals'}
        </button>
      </form>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-2 scrollbar-hide text-xs font-medium text-gray-500">
        <span className="whitespace-nowrap px-3 py-1 bg-white border border-gray-200 rounded-full cursor-pointer hover:border-blue-300 hover:text-blue-600 transition-colors" onClick={() => setQuery('Best Budget Wireless Earbuds')}>Wireless Earbuds</span>
        <span className="whitespace-nowrap px-3 py-1 bg-white border border-gray-200 rounded-full cursor-pointer hover:border-blue-300 hover:text-blue-600 transition-colors" onClick={() => setQuery('Reliable Cheap 4K Monitor')}>4K Monitors</span>
        <span className="whitespace-nowrap px-3 py-1 bg-white border border-gray-200 rounded-full cursor-pointer hover:border-blue-300 hover:text-blue-600 transition-colors" onClick={() => setQuery('Budget Friendly Espresso Machines')}>Espresso Machines</span>
        <span className="whitespace-nowrap px-3 py-1 bg-white border border-gray-200 rounded-full cursor-pointer hover:border-blue-300 hover:text-blue-600 transition-colors" onClick={() => setQuery('Sturdy Cheap Office Chairs')}>Office Chairs</span>
      </div>
    </div>
  );
};

export default SearchBar;
