import Link from 'next/link';

export default function UserProfile({ user, isOwn = false, showActions = true }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getUserLevel = (reviewCount) => {
    if (reviewCount >= 100) return { level: 'Movie Critic', color: 'text-purple-600', badge: '🎬' };
    if (reviewCount >= 50) return { level: 'Cinema Expert', color: 'text-blue-600', badge: '🎭' };
    if (reviewCount >= 20) return { level: 'Film Enthusiast', color: 'text-green-600', badge: '🎪' };
    if (reviewCount >= 5) return { level: 'Movie Fan', color: 'text-yellow-600', badge: '⭐' };
    return { level: 'New Reviewer', color: 'text-gray-600', badge: '🍿' };
  };

  const userLevel = getUserLevel(user.reviewCount || 0);

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header Banner */}
      <div className="bg-blue-600 h-24"></div>
      
      {/* Profile Content */}
      <div className="px-6 pb-6">
        {/* Profile Picture & Name */}
        <div className="flex items-start -mt-12 mb-4">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-blue-600 flex items-center justify-center">
            <span className="text-3xl font-bold text-white">
              {user.firstName?.charAt(0)?.toUpperCase() || user.username?.charAt(0)?.toUpperCase() || 'U'}
            </span>
          </div>
          <div className="ml-4 mt-12">
            <h1 className="text-2xl font-bold text-gray-800">
              {user.firstName} {user.lastName}
            </h1>
            <p className="text-gray-600">@{user.username}</p>
            <div className={`flex items-center mt-1 ${userLevel.color}`}>
              <span className="mr-1">{userLevel.badge}</span>
              <span className="text-sm font-medium">{userLevel.level}</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        {user.bio && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">About</h3>
            <p className="text-gray-700 leading-relaxed">{user.bio}</p>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{user.reviewCount || 0}</div>
            <div className="text-sm text-gray-600">Reviews Written</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{user.favoriteGenres?.length || 0}</div>
            <div className="text-sm text-gray-600">Favorite Genres</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {formatDate(user.joinDate || user.createdAt).split(',')[1]?.trim() || 'N/A'}
            </div>
            <div className="text-sm text-gray-600">Member Since</div>
          </div>
        </div>

        {/* Favorite Genres */}
        {user.favoriteGenres && user.favoriteGenres.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Favorite Genres</h3>
            <div className="flex flex-wrap gap-2">
              {user.favoriteGenres.map(genre => (
                <span
                  key={genre}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Member Info */}
        <div className="text-sm text-gray-500 mb-6">
          <p>Member since {formatDate(user.joinDate || user.createdAt)}</p>
          {user.role === 'admin' && (
            <p className="text-red-600 font-medium mt-1">🛡️ Administrator</p>
          )}
        </div>

        {/* Action Buttons */}
        {showActions && (
          <div className="flex gap-3">
            {isOwn ? (
              <Link
                href="/profile/edit"
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium text-center hover:bg-blue-700 transition-colors"
              >
                Edit Profile
              </Link>
            ) : (
              <Link
                href={`/users/${user._id}/reviews`}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium text-center hover:bg-blue-700 transition-colors"
              >
                View Reviews
              </Link>
            )}
            <Link
              href={`/users/${user._id}`}
              className="border border-blue-600 text-blue-600 py-2 px-4 rounded-lg font-medium text-center hover:bg-blue-50 transition-colors"
            >
              Full Profile
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}