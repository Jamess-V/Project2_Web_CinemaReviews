'use client';

import { useEffect, useState } from 'react';
import MovieCard from '../../components/MovieCard';
import MovieForm from '../../components/MovieForm';
import SearchBar from '../../components/SearchBar';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [currentFilters, setCurrentFilters] = useState({});

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async (filters = {}) => {
    try {
      setLoading(true);
      console.log('Fetching movies with filters:', filters);
      
      const queryParams = new URLSearchParams();
      
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.genre) queryParams.append('genre', filters.genre);
      if (filters.sortBy) queryParams.append('sortBy', filters.sortBy);
      
      const url = `/api/movies?${queryParams}`;
      console.log('Fetching URL:', url);
      
      const response = await fetch(url);
      console.log('Response status:', response.status);
      
      const data = await response.json();
      console.log('API response:', data);
      
      if (data.success) {
        console.log('Movies data:', data.data);
        setMovies(data.data);
        setFilteredMovies(data.data);
      } else {
        console.error('API returned error:', data.error);
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
      console.log('Loading set to false');
    }
  };

  const handleSearch = (filters) => {
    setCurrentFilters(filters);
    fetchMovies(filters);
  };

  const handleAddMovie = async (movieData) => {
    try {
      const response = await fetch('/api/movies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieData),
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert('Movie added successfully!');
        setShowAddForm(false);
        fetchMovies(currentFilters);
      } else {
        alert('Error adding movie: ' + data.error);
      }
    } catch (error) {
      console.error('Error adding movie:', error);
      alert('Error adding movie');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading movies...</p>
        </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50">
      <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Movies</h1>
          <p className="text-gray-600 mt-2">Discover and explore amazing movies</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Add Movie
        </button>
      </div>

      {/* Add Movie Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">Add New Movie</h2>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <MovieForm onSubmit={handleAddMovie} />
            </div>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} initialFilters={currentFilters} />

      {/* Movies Grid */}
      {filteredMovies.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎬</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No movies found</h3>
          <p className="text-gray-600 mb-6">
            {Object.keys(currentFilters).length > 0 
              ? 'Try adjusting your search filters or add some movies to get started.'
              : 'Be the first to add a movie to the database!'
            }
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Add First Movie
          </button>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              {filteredMovies.length} movie{filteredMovies.length !== 1 ? 's' : ''} found
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        </>
      )}
      </div>
    </div>
  );
}