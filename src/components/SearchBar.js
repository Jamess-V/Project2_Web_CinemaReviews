import { useState } from 'react';

const genres = [
  'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime',
  'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror',
  'Music', 'Mystery', 'Romance', 'Sci-Fi', 'Sport', 'Thriller', 'War', 'Western'
];

export default function SearchBar({ onSearch, onFilter, initialFilters = {} }) {
  const [searchTerm, setSearchTerm] = useState(initialFilters.search || '');
  const [selectedGenre, setSelectedGenre] = useState(initialFilters.genre || '');
  const [sortBy, setSortBy] = useState(initialFilters.sortBy || 'title');

  const handleSearch = (e) => {
    e.preventDefault();
    const filters = {
      search: searchTerm.trim(),
      genre: selectedGenre,
      sortBy
    };
    onSearch && onSearch(filters);
  };

  const handleClear = () => {
    setSearchTerm('');
    setSelectedGenre('');
    setSortBy('title');
    const filters = {
      search: '',
      genre: '',
      sortBy: 'title'
    };
    onSearch && onSearch(filters);
  };

  const handleQuickFilter = (genre) => {
    setSelectedGenre(genre);
    const filters = {
      search: searchTerm.trim(),
      genre: genre,
      sortBy
    };
    onSearch && onSearch(filters);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <form onSubmit={handleSearch} className="space-y-4">
        {/* Main Search Row */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Movies
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Genre Filter */}
          <div className="md:w-48">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Genre
            </label>
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            >
              <option value="">All Genres</option>
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="md:w-48">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            >
              <option value="title">Title A-Z</option>
              <option value="year">Release Year</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Search
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
        </div>
      </form>

      {/* Quick Genre Filters */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm font-medium text-gray-700 mb-2">Quick Filters:</p>
        <div className="flex flex-wrap gap-2">
          {['Action', 'Comedy', 'Drama', 'Horror', 'Romance'].map(genre => (
            <button
              key={genre}
              type="button"
              onClick={() => handleQuickFilter(genre)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedGenre === genre
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Active Filters Display */}
      {(searchTerm || selectedGenre) && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-700">Active filters:</span>
            {searchTerm && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                Search: "{searchTerm}"
              </span>
            )}
            {selectedGenre && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                Genre: {selectedGenre}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}