import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/mongodb.js';
import Review from '../../../../models/Review.js';
import User from '../../../../models/User.js';

export async function GET(request, { params }) {
  try {
    await connectDB();
    
    const reviewId = params.id;
    
    const review = await Review.findById(reviewId)
      .populate('movie', 'title poster')
      .populate('user', 'username profilePicture');
    
    if (!review) {
      return NextResponse.json({
        success: false,
        error: 'Review not found'
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      data: review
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
    
    const reviewId = params.id;
    const body = await request.json();
    const { rating, comment, title, spoilerWarning } = body;
    
    // Validation
    if (rating && (rating < 1 || rating > 5)) {
      return NextResponse.json({
        success: false,
        error: 'Rating must be between 1 and 5'
      }, { status: 400 });
    }
    
    const updateData = {};
    if (rating !== undefined) updateData.rating = parseInt(rating);
    if (comment !== undefined) updateData.comment = comment.trim();
    if (title !== undefined) updateData.title = title.trim();
    if (spoilerWarning !== undefined) updateData.spoilerWarning = spoilerWarning;
    
    const review = await Review.findByIdAndUpdate(
      reviewId,
      updateData,
      { new: true, runValidators: true }
    ).populate('movie', 'title poster')
     .populate('user', 'username profilePicture');
    
    if (!review) {
      return NextResponse.json({
        success: false,
        error: 'Review not found'
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      data: review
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
    
    const reviewId = params.id;
    
    const review = await Review.findById(reviewId);
    
    if (!review) {
      return NextResponse.json({
        success: false,
        error: 'Review not found'
      }, { status: 404 });
    }
    
    // Update user's review count
    await User.findByIdAndUpdate(review.user, {
      $inc: { reviewCount: -1 }
    });
    
    await Review.findByIdAndDelete(reviewId);
    
    return NextResponse.json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}