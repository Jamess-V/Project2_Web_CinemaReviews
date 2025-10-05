'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ReviewCard from '../../../components/ReviewCard';
import ReviewForm from '../../../components/ReviewForm';

export default function MovieDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchMovie();
      fetchReviews();
    }
  }, [params.id]);

  const fetchMovie = async () => {
    try {
      const response = await fetch(`/api/movies/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        console.log('Movie API response:', data);
        setMovie(data.data || data);
      } else {
        setError('Movie not found');
      }
    } catch (error) {
      setError('Error fetching movie details');
      console.error('Error fetching movie:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await fetch(`/api/reviews?movieId=${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleReviewSubmit = async (reviewData) => {
    console.log('Submitting review data:', reviewData);
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData),
      });

      if (response.ok) {
        setShowReviewForm(false);
        fetchReviews(); // Refresh reviews
        fetchMovie(); // Refresh movie to update rating
        alert('Review submitted successfully!');
      } else {
        const errorData = await response.json();
        const errorMessage = errorData.error || errorData.message || 'Unknown error occurred';
        alert('Error submitting review: ' + errorMessage);
        console.error('API Error:', errorData);
      }
    } catch (error) {
      alert('Error submitting review');
      console.error('Error:', error);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<span key={i} className="text-yellow-400">★</span>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<span key={i} className="text-yellow-400">☆</span>);
      } else {
        stars.push(<span key={i} className="text-gray-300">☆</span>);
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link href="/movies" className="text-blue-600 hover:underline">
            Back to Movies
          </Link>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Movie Not Found</h1>
          <Link href="/movies" className="text-blue-600 hover:underline">
            Back to Movies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Movie Poster */}
            <div className="lg:col-span-1">
              <img 
                src={movie.poster || 'https://via.placeholder.com/400x600?text=No+Poster'} 
                alt={movie.title}
                className="w-full max-w-sm mx-auto rounded-lg shadow-2xl"
              />
            </div>

            {/* Movie Details */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-lg">
                  <span>{movie.releaseYear}</span>
                  <span>•</span>
                  <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">{movie.genre}</span>
                  {movie.duration && (
                    <>
                      <span>•</span>
                      <span>{movie.duration} min</span>
                    </>
                  )}
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="flex text-2xl">
                    {renderStars(movie.averageRating || 0)}
                  </div>
                  <span className="ml-2 text-xl font-semibold">
                    {(movie.averageRating || 0).toFixed(1)}/5
                  </span>
                </div>
                <span className="text-gray-300">
                  ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
                </span>
              </div>

              {/* Director */}
              {movie.director && (
                <div>
                  <h3 className="text-lg font-semibold mb-1">Director</h3>
                  <p className="text-gray-200">{movie.director}</p>
                </div>
              )}

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-200 leading-relaxed">{movie.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => setShowReviewForm(true)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Write Review
                </button>
                <Link
                  href={`/movies/${movie._id}/reviews`}
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  All Reviews
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reviews Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Recent Reviews</h2>
          <Link 
            href={`/movies/${movie._id}/reviews`}
            className="text-blue-600 hover:underline"
          >
            View All Reviews
          </Link>
        </div>

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.slice(0, 4).map((review) => (
              <ReviewCard key={review._id} review={review} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No reviews yet for this movie.</p>
            <button
              onClick={() => setShowReviewForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              Be the First to Review
            </button>
          </div>
        )}
      </div>

      {/* Review Form Modal */}
      {showReviewForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Write a Review for {movie.title}</h3>
              <button
                onClick={() => setShowReviewForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <ReviewForm
              movieId={movie._id}
              onSubmit={handleReviewSubmit}
              onCancel={() => setShowReviewForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}