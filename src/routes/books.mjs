import { Router } from 'express';
import {
    getBooks,
    getBooksProjection,
    createBook,
    createManyBooks,
    updateBook,
    updateManyBooks,
    getBookById,
    deleteBook,
    deleteManyBooks,
    replaceBook,
    getBooksCursor,
    getBooksAnalytics
} from '../controllers/books.mjs'
import checkAuth from '../middlewares/auth.js';
import {
    bookAccess,
} from '../middlewares/middlwares.mjs';


const router = Router();

router
    .route('/projection')
    .get(getBooksProjection);

router
    .route('/')
    .get(getBooks)
    .post(checkAuth, bookAccess, createBook)
    .delete (checkAuth, bookAccess, deleteManyBooks);

router
    .route('/many')
    .post(checkAuth, bookAccess, createManyBooks)
    .patch(checkAuth, bookAccess, updateManyBooks);

router
  .route('/cursor')
  .get(checkAuth, bookAccess, getBooksCursor);

router
  .route('/analytics')
  .get(checkAuth, bookAccess, getBooksAnalytics);

router
  .route('/:bookId')
  .get(getBookById)
  .put(checkAuth, bookAccess, replaceBook)
  .patch(checkAuth, bookAccess, updateBook)
  .delete(checkAuth, bookAccess, deleteBook);


export default router;
