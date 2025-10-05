import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/mongodb.js';
import Review from '../../../../models/Review.js';
import User from '../../../../models/User.js';

export async function GET(request, { params }) {
  try {
    await connectDB();
    
    const userId = params.id;
    
    const user = await User.findById(userId).select('-email');
    
    if (!user) {
      return NextResponse.json({
        success: false,
        error: 'User not found'
      }, { status: 404 });
    }
    
    // Get user's reviews
    const reviews = await Review.find({ user: userId, isActive: true })
      .populate('movie', 'title poster')
      .sort({ createdAt: -1 });
    
    const userWithReviews = {
      ...user.toObject(),
      reviews
    };
    
    return NextResponse.json({
      success: true,
      data: userWithReviews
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
    
    const userId = params.id;
    const body = await request.json();
    const { firstName, lastName, username, bio, favoriteGenres, profilePicture } = body;
    
    const updateData = {};
    if (firstName) updateData.firstName = firstName.trim();
    if (lastName) updateData.lastName = lastName.trim();
    if (username) updateData.username = username.toLowerCase().trim();
    if (bio !== undefined) updateData.bio = bio.trim();
    if (favoriteGenres) updateData.favoriteGenres = favoriteGenres;
    if (profilePicture) updateData.profilePicture = profilePicture;
    
    // Check if username is already taken (if updating username)
    if (username) {
      const existingUser = await User.findOne({
        username: username.toLowerCase().trim(),
        _id: { $ne: userId }
      });
      
      if (existingUser) {
        return NextResponse.json({
          success: false,
          error: 'Username is already taken'
        }, { status: 400 });
      }
    }
    
    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-email');
    
    if (!user) {
      return NextResponse.json({
        success: false,
        error: 'User not found'
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      data: user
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
    
    const userId = params.id;
    
    const user = await User.findById(userId);
    
    if (!user) {
      return NextResponse.json({
        success: false,
        error: 'User not found'
      }, { status: 404 });
    }
    
    // Delete all reviews by this user
    await Review.deleteMany({ user: userId });
    
    // Delete the user
    await User.findByIdAndDelete(userId);
    
    return NextResponse.json({
      success: true,
      message: 'User and associated reviews deleted successfully'
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}