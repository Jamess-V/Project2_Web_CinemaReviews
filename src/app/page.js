export const metadata = {
  title: 'CinemaReviews - Movie Review Platform',
  description: 'Discover movies, read honest reviews, and share your thoughts with fellow movie lovers',
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            CinemaReviews
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Discover amazing movies, read honest reviews, and share your thoughts with fellow movie lovers.
          </p>
          <div className="flex justify-center gap-4">
            <a href="/movies" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Browse Movies
            </a>
            <a href="/reviews" className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
              Latest Reviews
            </a>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-4 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-black">What You Can Do</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-white shadow-lg">
              <div className="text-4xl mb-4">🎬</div>
              <h3 className="text-xl font-semibold mb-3 text-black">Explore Movies</h3>
              <p className="text-black mb-6">
                Browse our extensive collection of movies from all genres and eras.
              </p>
              <a href="/movies" className="text-blue-600 font-semibold hover:underline">
                Start Browsing →
              </a>
            </div>
            
            <div className="text-center p-8 rounded-xl bg-white shadow-lg">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-3 text-black">Read Reviews</h3>
              <p className="text-black mb-6">
                Get honest opinions from real movie watchers before you watch.
              </p>
              <a href="/reviews" className="text-blue-600 font-semibold hover:underline">
                Read Reviews →
              </a>
            </div>
            
            <div className="text-center p-8 rounded-xl bg-white shadow-lg">
              <div className="text-4xl mb-4">✍️</div>
              <h3 className="text-xl font-semibold mb-3 text-black">Share Your Opinion</h3>
              <p className="text-black mb-6">
                Write reviews and help others discover great movies.
              </p>
              <a href="/users" className="text-blue-600 font-semibold hover:underline">
                Join Community →
              </a>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}