export default function ReviewCard({ review }) {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span 
          key={i} 
          className={i <= rating ? "text-yellow-400" : "text-gray-300"}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-sm font-bold text-white">
              {review.user?.firstName?.charAt(0)?.toUpperCase() || 
               review.user?.username?.charAt(0)?.toUpperCase() || 'U'}
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">
              {review.user?.username || 'Anonymous'}
            </h4>
            <p className="text-sm text-gray-500">
              {formatDate(review.createdAt)}
            </p>
          </div>
        </div>
        
        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex">
            {renderStars(review.rating)}
          </div>
          <span className="text-sm font-medium text-gray-700">
            {review.rating}/5
          </span>
        </div>
      </div>

      {/* Review Title */}
      {review.title && (
        <h5 className="font-medium text-gray-800 mb-2">
          {review.title}
        </h5>
      )}

      {/* Review Comment */}
      <p className="text-gray-700 leading-relaxed mb-4">
        {review.comment}
      </p>

      {/* Spoiler Warning */}
      {review.spoilerWarning && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-2 mb-4">
          <p className="text-sm text-yellow-800 font-medium">
            ⚠️ This review contains spoilers
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-600 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V18m-7-8a2 2 0 01-2-2V6a2 2 0 012-2h2.343M7 20L4.343 17.343A2 2 0 003 15.828V12a2 2 0 012-2h1m0 0L9.828 7.172a2 2 0 012.829 0L16.828 11" />
            </svg>
            <span className="text-sm">
              Helpful ({review.helpfulVotes || 0})
            </span>
          </button>
        </div>

        {/* Movie Link */}
        {review.movie && (
          <div className="text-sm text-gray-500">
            Review for: <span className="font-medium">{review.movie.title}</span>
          </div>
        )}
      </div>
    </div>
  );
}