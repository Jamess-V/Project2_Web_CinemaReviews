'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import './globals.css';

export default function RootLayout({ children }) {
  const [user, setUser] = useState(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Check for logged-in user
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Listen for storage changes (when user logs in/out in another tab)
    const handleStorageChange = () => {
      const savedUser = localStorage.getItem('user');
      setUser(savedUser ? JSON.parse(savedUser) : null);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    // Optionally redirect to home page
    window.location.href = '/';
  };
  return (
    <html lang="en">
      <body className="min-h-screen bg-blue-50">
        <nav className="bg-white shadow-lg border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-2">
                <span className="text-2xl">🎬</span>
                <span className="text-xl font-bold text-gray-800">CinemaReviews</span>
              </Link>

              {/* Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">
                  Home
                </Link>
                <Link href="/movies" className="text-gray-600 hover:text-blue-600 font-medium">
                  Movies
                </Link>
                <Link href="/reviews" className="text-gray-600 hover:text-blue-600 font-medium">
                  Reviews
                </Link>
                <Link href="/users" className="text-gray-600 hover:text-blue-600 font-medium">
                  Community
                </Link>
                
                {/* Auth Links */}
                <div className="flex items-center space-x-4 ml-8 pl-8 border-l border-gray-200">
                  {isClient && user ? (
                    // Show user profile when logged in
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {user.firstName?.charAt(0)?.toUpperCase() || user.username?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div className="hidden lg:block">
                          <p className="text-sm font-medium text-gray-800">
                            {user.firstName ? `${user.firstName} ${user.lastName}` : user.username}
                          </p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="text-gray-600 hover:text-red-600 font-medium text-sm"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    // Show login/signup when not logged in
                    <>
                      <Link href="/login" className="text-gray-600 hover:text-blue-600 font-medium">
                        Login
                      </Link>
                      <Link href="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium">
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button className="text-gray-600 hover:text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </nav>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-gray-800 text-white">
          <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-2xl">🎬</span>
                  <span className="text-xl font-bold">CinemaReviews</span>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Explore</h3>
                <ul className="space-y-2">
                  <li><Link href="/movies" className="text-gray-400 hover:text-white">Browse Movies</Link></li>
                  <li><Link href="/reviews" className="text-gray-400 hover:text-white">Latest Reviews</Link></li>
                  <li><Link href="/users" className="text-gray-400 hover:text-white">Community</Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Genres</h3>
                <ul className="space-y-2">
                  <li><Link href="/movies?genre=Action" className="text-gray-400 hover:text-white">Action</Link></li>
                  <li><Link href="/movies?genre=Comedy" className="text-gray-400 hover:text-white">Comedy</Link></li>
                  <li><Link href="/movies?genre=Drama" className="text-gray-400 hover:text-white">Drama</Link></li>
                  <li><Link href="/movies?genre=Horror" className="text-gray-400 hover:text-white">Horror</Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">About</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 CinemaReviews. Built with Next.js, MongoDB & Tailwind CSS.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}