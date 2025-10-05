'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ReviewCard from '../../../../components/ReviewCard';
import ReviewForm from '../../../../components/ReviewForm';

export default function MovieReviewsPage() {
  const params = useParams();
  const router = useRouter();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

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
        setMovie(data.data || data);
      } else {
        setError('Movie not found');
      }
    } catch (error) {
      setError('Error fetching movie details');
      console.error('Error fetching movie:', error);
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
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmit = async (reviewData) => {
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

  const getSortedReviews = () => {
    const sortedReviews = [...reviews];
    switch (sortBy) {
      case 'newest':
        return sortedReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case 'oldest':
        return sortedReviews.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      case 'highest':
        return sortedReviews.sort((a, b) => b.rating - a.rating);
      case 'lowest':
        return sortedReviews.sort((a, b) => a.rating - b.rating);
      default:
        return sortedReviews;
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

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating]++;
    });
    return distribution;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading reviews...</p>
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

  const ratingDistribution = getRatingDistribution();
  const sortedReviews = getSortedReviews();

  return (
    <div className="min-h-screen bg-blue-50">
      {/* Movie Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-6">
            <img 
              src={movie.poster || 'https://via.placeholder.com/100x150?text=No+Poster'} 
              alt={movie.title}
              className="w-20 h-30 object-cover rounded-lg shadow"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{movie.title}</h1>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-gray-600">{movie.releaseYear}</span>
                <span className="text-gray-400">•</span>
                <span className="text-blue-600">{movie.genre}</span>
                <span className="text-gray-400">•</span>
                <Link 
                  href={`/movies/${movie._id}`}
                  className="text-blue-600 hover:underline"
                >
                  Back to Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Reviews Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Reviews Summary</h2>
              
              {/* Overall Rating */}
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-gray-800 mb-2">
                  {(movie.averageRating || 0).toFixed(1)}
                </div>
                <div className="flex justify-center text-2xl mb-2">
                  {renderStars(movie.averageRating || 0)}
                </div>
                <p className="text-gray-600">
                  Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                </p>
              </div>

              {/* Rating Distribution */}
              {reviews.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Rating Breakdown</h3>
                  {[5, 4, 3, 2, 1].map(rating => (
                    <div key={rating} className="flex items-center mb-2">
                      <span className="text-sm w-3">{rating}</span>
                      <span className="text-yellow-400 mx-2">★</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-2 mx-2">
                        <div 
                          className="bg-yellow-400 h-2 rounded-full"
                          style={{ 
                            width: reviews.length > 0 ? `${(ratingDistribution[rating] / reviews.length) * 100}%` : '0%' 
                          }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600 w-8">{ratingDistribution[rating]}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Write Review Button */}
              <button
                onClick={() => setShowReviewForm(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                Write a Review
              </button>
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                All Reviews ({reviews.length})
              </h2>
              
              {/* Sort Options */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Rated</option>
                <option value="lowest">Lowest Rated</option>
              </select>
            </div>

            {/* Reviews */}
            {reviews.length > 0 ? (
              <div className="space-y-6">
                {sortedReviews.map((review) => (
                  <ReviewCard key={review._id} review={review} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="max-w-md mx-auto">
                  <div className="text-6xl text-gray-300 mb-4">📝</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No Reviews Yet</h3>
                  <p className="text-gray-600 mb-6">
                    Be the first to share your thoughts about this movie!
                  </p>
                  <button
                    onClick={() => setShowReviewForm(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
                  >
                    Write the First Review
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Review Form Modal */}
      {showReviewForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Write a Review for {movie.title}</h3>
              <button
                onClick={() => setShowReviewForm(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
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