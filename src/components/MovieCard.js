import Link from 'next/link';

export default function MovieCard({ movie }) {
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

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="aspect-w-2 aspect-h-3 relative">
        <img 
          src={movie.poster || 'https://via.placeholder.com/300x450?text=No+Poster'} 
          alt={movie.title}
          className="w-full h-64 object-cover"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
          {movie.title}
        </h3>
        
        <div className="flex items-center mb-2">
          <span className="text-sm text-gray-600">{movie.releaseYear}</span>
          <span className="mx-2 text-gray-400">•</span>
          <span className="text-sm text-blue-600">{movie.genre}</span>
        </div>
        
        <div className="flex items-center mb-3">
          <div className="flex">
            {renderStars(movie.averageRating || 0)}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            ({(movie.averageRating || 0).toFixed(1)})
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {movie.description}
        </p>
        
        <div className="flex gap-2">
          <Link 
            href={`/movies/${movie._id}`}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md text-center text-sm hover:bg-blue-700 transition-colors"
          >
            View Details
          </Link>
          <Link 
            href={`/movies/${movie._id}/reviews`}
            className="flex-1 border border-blue-600 text-blue-600 px-4 py-2 rounded-md text-center text-sm hover:bg-blue-50 transition-colors"
          >
            Reviews
          </Link>
        </div>
      </div>
    </div>
  );
}