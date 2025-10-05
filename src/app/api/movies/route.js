import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb.js';
import Movie from '../../../models/Movie.js';

export async function GET(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const genre = searchParams.get('genre') || '';
    const sortBy = searchParams.get('sortBy') || 'title';
    
    // Build query
    let query = {};
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (genre) {
      query.genre = genre;
    }
    
    // Build sort
    let sort = {};
    switch (sortBy) {
      case 'rating':
        sort.averageRating = -1;
        break;
      case 'year':
        sort.releaseYear = -1;
        break;
      default:
        sort.title = 1;
    }
    
    const movies = await Movie.find(query).sort(sort);
    
    return NextResponse.json({
      success: true,
      data: movies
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
    const { title, genre, releaseYear, description, poster } = body;
    
    // Validation
    if (!title || !genre || !releaseYear || !description) {
      return NextResponse.json({
        success: false,
        error: 'Missing required fields'
      }, { status: 400 });
    }
    
    const movie = new Movie({
      title,
      genre,
      releaseYear: parseInt(releaseYear),
      description,
      poster: poster || 'https://via.placeholder.com/300x450?text=No+Poster'
    });
    
    await movie.save();
    
    return NextResponse.json({
      success: true,
      data: movie
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}