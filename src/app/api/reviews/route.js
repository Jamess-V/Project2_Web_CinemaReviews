import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb.js';
import Movie from '../../../models/Movie.js';
import Review from '../../../models/Review.js';
import User from '../../../models/User.js';

export async function GET(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const movieId = searchParams.get('movieId');
    const userId = searchParams.get('userId');
    const limit = parseInt(searchParams.get('limit')) || 20;
    const page = parseInt(searchParams.get('page')) || 1;
    const skip = (page - 1) * limit;
    
    // Build query
    let query = { isActive: true };
    if (movieId) {
      query.movie = movieId;
    }
    if (userId) {
      query.user = userId;
    }
    
    const reviews = await Review.find(query)
      .populate('movie', 'title poster')
      .populate('user', 'username profilePicture')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Review.countDocuments(query);
    
    // For simple movie reviews, return just the array
    if (movieId && !searchParams.get('paginated')) {
      return NextResponse.json(reviews);
    }
    
    // For paginated results, return with metadata
    return NextResponse.json({
      success: true,
      data: reviews,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    
    const body = await request.json();
    console.log('Received review data:', body);
    const { movieId, username, rating, comment, title, spoilerWarning } = body;
    
    // Validation
    if (!movieId || !username || !rating || !comment) {
      return NextResponse.json({
        success: false,
        error: 'Missing required fields'
      }, { status: 400 });
    }
    
    if (rating < 1 || rating > 5) {
      return NextResponse.json({
        success: false,
        error: 'Rating must be between 1 and 5'
      }, { status: 400 });
    }

    // Validate movieId format
    if (!/^[0-9a-fA-F]{24}$/.test(movieId)) {
      return NextResponse.json({
        success: false,
        error: 'Invalid movie ID format'
      }, { status: 400 });
    }
    
    // Check if movie exists
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return NextResponse.json({
        success: false,
        error: 'Movie not found'
      }, { status: 404 });
    }
    
    // Find or create user
    let user = await User.findOne({ username: username.trim() });
    if (!user) {
      const cleanUsername = username.toLowerCase().replace(/[^a-z0-9]/g, '');
      const timestamp = Date.now();
      user = new User({
        username: username.trim(),
        firstName: username.trim(),
        lastName: 'User',
        email: `${cleanUsername}${timestamp}@moviereview.local`
      });
      try {
        await user.save();
      } catch (userError) {
        console.error('User creation error:', userError);
        return NextResponse.json({
          success: false,
          error: 'Failed to create user profile'
        }, { status: 500 });
      }
    }
    
    // Check if user already reviewed this movie
    const existingReview = await Review.findOne({
      movie: movieId,
      user: user._id,
      isActive: true
    });
    
    if (existingReview) {
      return NextResponse.json({
        success: false,
        error: 'You have already reviewed this movie'
      }, { status: 400 });
    }
    
    const review = new Review({
      movie: movieId,
      user: user._id,
      rating: parseInt(rating),
      comment: comment.trim(),
      title: title?.trim() || '',
      spoilerWarning: spoilerWarning || false
    });
    
    await review.save();
    
    // Update user's review count
    await User.findByIdAndUpdate(user._id, {
      $inc: { reviewCount: 1 }
    });
    
    // Update movie's average rating
    await movie.updateRating();
    
    // Populate the review before returning
    await review.populate('movie', 'title poster');
    await review.populate('user', 'username profilePicture');
    
    return NextResponse.json({
      success: true,
      data: review
    }, { status: 201 });
  } catch (error) {
    console.error('Review submission error:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Internal server error'
    }, { status: 500 });
  }
}