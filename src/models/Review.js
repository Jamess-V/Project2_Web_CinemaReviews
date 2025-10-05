import mongoose from 'mongoose';

const ReviewSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: [true, 'Movie reference is required']
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required']
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5']
  },
  comment: {
    type: String,
    required: [true, 'Comment is required'],
    trim: true,
    maxLength: [2000, 'Comment cannot exceed 2000 characters'],
    minLength: [10, 'Comment must be at least 10 characters']
  },
  title: {
    type: String,
    trim: true,
    maxLength: [100, 'Review title cannot exceed 100 characters']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  helpfulVotes: {
    type: Number,
    default: 0,
    min: [0, 'Helpful votes cannot be negative']
  },
  spoilerWarning: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Compound index to ensure one review per user per movie
ReviewSchema.index({ movie: 1, user: 1 }, { unique: true });

// Other indexes for better query performance
ReviewSchema.index({ movie: 1, isActive: 1 });
ReviewSchema.index({ user: 1, isActive: 1 });
ReviewSchema.index({ rating: 1 });
ReviewSchema.index({ createdAt: -1 });
ReviewSchema.index({ helpfulVotes: -1 });

// Virtual for rating stars display
ReviewSchema.virtual('ratingStars').get(function() {
  return '★'.repeat(this.rating) + '☆'.repeat(5 - this.rating);
});

// Virtual for review age
ReviewSchema.virtual('reviewAge').get(function() {
  const now = new Date();
  const diffTime = Math.abs(now - this.createdAt);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 30) return `${diffDays} days ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
});

// Pre-save middleware to update user review count
ReviewSchema.pre('save', async function(next) {
  if (this.isNew) {
    await mongoose.model('User').findByIdAndUpdate(
      this.user,
      { $inc: { reviewCount: 1 } }
    );
  }
  next();
});

// Pre-remove middleware to decrease user review count
ReviewSchema.pre('remove', async function(next) {
  await mongoose.model('User').findByIdAndUpdate(
    this.user,
    { $inc: { reviewCount: -1 } }
  );
  next();
});

export default mongoose.models.Review || mongoose.model('Review', ReviewSchema);