const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Book title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    author: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
      maxlength: [100, 'Author name cannot exceed 100 characters'],
    },
    genre: {
      type: String,
      required: [true, 'Genre is required'],
      enum: {
        values: [
          'Fiction',
          'Non-Fiction',
          'Sci-Fi',
          'Fantasy',
          'Mystery',
          'Romance',
          'Thriller',
          'Biography',
          'Self-Help',
          'History',
          'Science',
          'Technology',
          'Philosophy',
          'Poetry',
          'Other',
        ],
        message: '{VALUE} is not a valid genre',
      },
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    rating: {
      type: Number,
      min: [0, 'Rating must be at least 0'],
      max: [5, 'Rating cannot exceed 5'],
      default: 0,
    },
    pageCount: {
      type: Number,
      min: [1, 'Page count must be at least 1'],
      default: 1,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    coverColor: {
      type: String,
      default: '#6366f1',
    },
  },
  {
    timestamps: true,
  }
);

// Index for search
bookSchema.index({ title: 'text', author: 'text' });

module.exports = mongoose.model('Book', bookSchema);
