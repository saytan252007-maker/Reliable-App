
import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import ProductCard from './components/ProductCard';
import { searchProducts } from './services/geminiService';
import { Product, SearchResult, SortOption } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>(SortOption.BEST_VALUE);
  const [sortedProducts, setSortedProducts] = useState<Product[]>([]);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await searchProducts(query);
      setResults(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while searching. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (results) {
      const sorted = [...results.products].sort((a, b) => {
        switch (sortOption) {
          case SortOption.LOWEST_PRICE:
            return parseFloat(a.price) - parseFloat(b.price);
          case SortOption.HIGHEST_RELIABILITY:
            return b.reliabilityScore - a.reliabilityScore;
          case SortOption.BEST_VALUE:
          default:
            // Custom logic for "Best Value" (Price vs Reliability ratio)
            const scoreA = (a.reliabilityScore * a.rating) / parseFloat(a.price);
            const scoreB = (b.reliabilityScore * b.rating) / parseFloat(b.price);
            return scoreB - scoreA;
        }
      });
      setSortedProducts(sorted);
    }
  }, [results, sortOption]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <i className="fas fa-search-dollar text-xl"></i>
            </div>
            <h1 className="text-xl font-black text-gray-900 tracking-tight">
              Reliable<span className="text-blue-600">Deals</span>
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-blue-600 transition-colors">How it works</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Extension</a>
            <a href="#" className="px-4 py-2 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors">Sign In</a>
          </div>
        </div>
      </nav>

      <main className="flex-1 py-12 px-4">
        {/* Hero Section */}
        <div className={`max-w-5xl mx-auto text-center mb-12 transition-all duration-700 ${results ? 'mt-4' : 'mt-20'}`}>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Stop guessing. <br/>
            Start <span className="text-blue-600 underline decoration-blue-100 underline-offset-8">finding</span> reliability.
          </h2>
          <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto font-medium">
            We use real-time AI to cross-reference thousands of products across all shopping apps to find the highest-rated cheap options.
          </p>
          <SearchBar onSearch={handleSearch} isLoading={loading} />
        </div>

        {/* Results Area */}
        <div className="max-w-7xl mx-auto">
          {error && (
            <div className="max-w-xl mx-auto p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3">
              <i className="fas fa-exclamation-circle"></i>
              <p>{error}</p>
            </div>
          )}

          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
                  <div className="aspect-[4/3] bg-gray-100"></div>
                  <div className="p-5 space-y-4">
                    <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                    <div className="h-10 bg-gray-100 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {results && !loading && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              {/* Filter bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Found {results.products.length} Smart Options</h3>
                  <p className="text-sm text-gray-500">Based on recent market data and reliability metrics.</p>
                </div>
                <div className="flex items-center gap-3">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Sort by:</label>
                  <select 
                    className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-semibold focus:ring-2 focus:ring-blue-100 outline-none transition-all cursor-pointer"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                  >
                    <option value={SortOption.BEST_VALUE}>{SortOption.BEST_VALUE}</option>
                    <option value={SortOption.LOWEST_PRICE}>{SortOption.LOWEST_PRICE}</option>
                    <option value={SortOption.HIGHEST_RELIABILITY}>{SortOption.HIGHEST_RELIABILITY}</option>
                  </select>
                </div>
              </div>

              {/* Expert Advice Box */}
              <div className="mb-10 p-6 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl text-white shadow-xl shadow-blue-100 flex flex-col md:flex-row gap-6 items-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0">
                  <i className="fas fa-lightbulb text-3xl"></i>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold mb-1">Shopping Insight</h4>
                  <p className="text-blue-50/90 leading-relaxed font-medium">
                    {results.expertAdvice}
                  </p>
                </div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Sources List */}
              {results.sources.length > 0 && (
                <div className="mt-16 p-8 bg-gray-50 rounded-3xl border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i className="fas fa-shield-alt text-blue-500"></i>
                    Data Verified Via:
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {results.sources.map((source, idx) => (
                      <a 
                        key={idx} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs font-semibold px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-blue-600 hover:border-blue-300 transition-all shadow-sm"
                      >
                        {source.title.split(' - ')[0]}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {!results && !loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="p-8 bg-white border border-gray-100 rounded-3xl text-center shadow-sm">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-robot text-2xl"></i>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">AI-Powered Search</h4>
                <p className="text-sm text-gray-500 leading-relaxed">We crawl major marketplaces to extract real-time prices and shipping info.</p>
              </div>
              <div className="p-8 bg-white border border-gray-100 rounded-3xl text-center shadow-sm">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-check-double text-2xl"></i>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Reliability Filtering</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Our algorithms check user reviews and brand reputation to ensure you buy once, buy right.</p>
              </div>
              <div className="p-8 bg-white border border-gray-100 rounded-3xl text-center shadow-sm">
                <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-wallet text-2xl"></i>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Price Tracking</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Get the absolute lowest price without the "cheap quality" risk.</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center text-white">
              <i className="fas fa-search-dollar"></i>
            </div>
            <span className="text-lg font-black tracking-tight">Reliable<span className="text-blue-600">Deals</span></span>
          </div>
          <p className="text-sm text-gray-400 mb-8 max-w-lg mx-auto">
            Powered by Google Gemini 3 Flash. We do the research so you don't have to.
          </p>
          <div className="flex justify-center gap-8 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-gray-900">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900">Terms of Service</a>
            <a href="#" className="hover:text-gray-900">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
