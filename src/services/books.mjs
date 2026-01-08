import Book from '../models/books.mjs';

const getBooksList = async () => {
  const books = await Book.find({isActive: true})
  return books;
};

const getBookById = async (bookId) => {
  const book = await Book.findById(bookId)
  return book;
};

const getBooksProjection = async (projection) => {
  const books = await Book.find({}, projection);
  return books;
};


const createBook = async (bookData) => {
  const newBook = await Book.create(bookData);
  return newBook;
};

const createManyBooks = async (booksArray) => {
  const newBooks = await Book.insertMany(booksArray);
  return newBooks;
};

const updateBook = async (bookId, bookData) => {
  const book = await Book.findByIdAndUpdate(bookId, {$set: bookData}, {new: true});
  return book;
}

const updateManyBooks = async (filter, updateData) => {
  const books = await Book.updateMany(filter, {$set: updateData});
  return books;
};

const replaceBookById = async (bookId, newBookData) => {
  const result = await Book.replaceOne({ _id: bookId }, newBookData);

  return result;
};

const deleteBook = async (bookId) => {
  const book = await Book.deleteOne({ _id: bookId });
  return book;
};

const deleteManyBooks = async (filter) => {
  const books = await Book.deleteMany(filter);
  return books;
}

const getBooksListCursor = async (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;

  const books = await Book.find({ isActive: true })
    .sort({  createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  return books;
};



const getBooksAnalytics = async () => {
  const aggregatedData = await Book.aggregate([
    {
      $match: {
        isActive: true
      }
    },
    {
      $group: {
        _id: '$genre',
        booksCount: { $sum: 1 },
        averagePrice: { $avg: '$price' },
        totalStock: { $sum: '$stock' }
      }
    },
    {
      $sort: {
        booksCount: -1
      }
    }
  ]);

  return aggregatedData;
};

export default {
  getBooksList,
  getBookById,
  getBooksProjection,
  createBook,
  createManyBooks,
  updateBook,
  updateManyBooks,
  replaceBookById,
  deleteBook,
  deleteManyBooks,
  getBooksListCursor,
  getBooksAnalytics
};
