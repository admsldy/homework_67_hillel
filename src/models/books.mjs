import mongoose from 'mongoose';

const BOOK_GENRES = [
  'detective',
  'fantasy',
  'science_fiction',
  'romance',
  'thriller',
  'novel',
  'horror',
  'historical',
  'classic',
  'non_fiction',
  'biography',
  'programming'
]

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    author: {
      type: String,
      required: true
    },
    image: {
      type: String,
    },
    year: {
      type: Number
    },
    description: {
      type: String
    },
    price: {
      type: Number,
      required: true
    },
    genre: {
      type: String,
      enum: BOOK_GENRES,
      required: true
    },
    stock: {
      type: Number,
      default: 0,
      min: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }, { timestamps: true });

const Book = mongoose.model('Book', bookSchema);

export default Book;
