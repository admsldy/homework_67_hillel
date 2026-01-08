import bookService from '../services/books.mjs';


const getBooks = async (req, res) => {
    const books = await bookService.getBooksList();

    res.render('ejs/books.ejs', {
        title: 'Books',
        books
    });
};

const getBookById = async (req, res) => {
    const book = await bookService.getBookById(req.params.bookId);
    if (!book) {
        return res.status(404).send('Book not found');
    }

    res.render('ejs/book-details.ejs', {
        title: 'Book details',
        book
    });
};

const getBooksProjection     = async (req, res) => {
    let projectionObj = {};

    if (req.query.fields) {
        req.query.fields.split(',').forEach(field => {
            projectionObj[field] = 1;
        });
    }
    const books = await bookService.getBooksProjection(projectionObj);

    return res.status(200).json({data: books});
}

const createBook = async (req, res) => {
    const newBook = await bookService.createBook(req.body);

    return res.status(201).json({ data: newBook });
};

const createManyBooks = async (req, res) => {
    const newBooks = await bookService.createManyBooks(req.body);
    return res.status(201).json({ data: newBooks });
}

const updateBook = async (req, res) => {
    const book = await bookService.updateBook(req.params.bookId, req.body);
    if (!book) {
        return res.status(404).json({error: `Book with id ${req.params.bookId} not found`});
    }
    return res.status(200).json({ data: book });
}

const updateManyBooks = async (req, res) => {
    const {filter, data} = req.body;

    const books = await bookService.updateManyBooks(filter, data);
    return res.status(200).json({ data: books });
}

const replaceBook = async (req, res) => {
    const book = await bookService.replaceBookById(req.params.bookId, req.body);
    return res.status(200).json({ data: book });
}


const deleteBook = async (req, res) => {
    const book = await bookService.deleteBook(req.params.bookId);

    res.status(204).send();
};

const deleteManyBooks = async (req, res) => {
    const books = await bookService.deleteManyBooks(req.body);

    return res.status(200).json({ data: books });
}

const getBooksCursor = async (req, res) => {
    const books = await bookService.getBooksListCursor(req.query);
    return  res.status(200).json({ data: books });
};

const getBooksAnalytics = async (req, res) => {
    const analytics = await bookService.getBooksAnalytics();
    return  res.status(200).json({ data: analytics });
};

export {
    getBooks,
    getBooksProjection,
    createBook,
    createManyBooks,
    updateBook,
    updateManyBooks,
    replaceBook,
    getBookById,
    deleteBook,
    deleteManyBooks,
    getBooksCursor,
    getBooksAnalytics
}