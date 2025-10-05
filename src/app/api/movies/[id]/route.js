import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/mongodb.js';
import Movie from '../../../../models/Movie.js';
import Review from '../../../../models/Review.js';

export async function GET(request, { params }) {
  try {
    await connectDB();
    
    const movieId = params.id;
    
    const movie = await Movie.findById(movieId);
    
    if (!movie) {
      return NextResponse.json({
        success: false,
        error: 'Movie not found'
      }, { status: 404 });
    }
    
    // Get reviews for this movie
    const reviews = await Review.find({ movie: movieId, isActive: true })
      .populate('user', 'username profilePicture')
      .sort({ createdAt: -1 });
    
    // Calculate average rating
    const totalRatings = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = reviews.length > 0 ? totalRatings / reviews.length : 0;
    
    const movieWithReviews = {
      ...movie.toObject(),
      reviews,
      averageRating: Number(averageRating.toFixed(1)),
      totalReviews: reviews.length
    };
    
    return NextResponse.json({
      success: true,
      data: movieWithReviews
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    await connectDB();
    
    const movieId = params.id;
    const body = await request.json();
    const { title, genre, releaseYear, description, poster, director, duration } = body;
    
    const updateData = {};
    if (title) updateData.title = title.trim();
    if (genre) updateData.genre = genre;
    if (releaseYear) updateData.releaseYear = parseInt(releaseYear);
    if (description) updateData.description = description.trim();
    if (poster) updateData.poster = poster;
    if (director) updateData.director = director.trim();
    if (duration) updateData.duration = parseInt(duration);
    
    const movie = await Movie.findByIdAndUpdate(
      movieId,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!movie) {
      return NextResponse.json({
        success: false,
        error: 'Movie not found'
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      data: movie
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB();
    
    const movieId = params.id;
    
    const movie = await Movie.findById(movieId);
    
    if (!movie) {
      return NextResponse.json({
        success: false,
        error: 'Movie not found'
      }, { status: 404 });
    }
    
    // Delete all reviews for this movie
    await Review.deleteMany({ movie: movieId });
    
    // Delete the movie
    await Movie.findByIdAndDelete(movieId);
    
    return NextResponse.json({
      success: true,
      message: 'Movie and associated reviews deleted successfully'
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}