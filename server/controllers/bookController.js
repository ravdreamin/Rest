const Book = require('../models/Book');

// @desc    Get all books
// @route   GET /api/books
// @access  Public
exports.getBooks = async (req, res, next) => {
    try {
        const { search, genre, isRead, sort } = req.query;
        const filter = {};

        // Search by title or author
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { author: { $regex: search, $options: 'i' } },
            ];
        }

        // Filter by genre
        if (genre && genre !== 'All') {
            filter.genre = genre;
        }

        // Filter by read status
        if (isRead !== undefined && isRead !== '') {
            filter.isRead = isRead === 'true';
        }

        // Sort options
        let sortOption = { createdAt: -1 };
        if (sort === 'title') sortOption = { title: 1 };
        if (sort === 'author') sortOption = { author: 1 };
        if (sort === 'rating') sortOption = { rating: -1 };
        if (sort === 'newest') sortOption = { createdAt: -1 };
        if (sort === 'oldest') sortOption = { createdAt: 1 };

        const books = await Book.find(filter).sort(sortOption);

        res.status(200).json({
            success: true,
            count: books.length,
            data: books,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single book
// @route   GET /api/books/:id
// @access  Public
exports.getBook = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                error: 'Book not found',
            });
        }

        res.status(200).json({
            success: true,
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create a book
// @route   POST /api/books
// @access  Public
exports.createBook = async (req, res, next) => {
    try {
        const book = await Book.create(req.body);

        res.status(201).json({
            success: true,
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Public
exports.updateBook = async (req, res, next) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!book) {
            return res.status(404).json({
                success: false,
                error: 'Book not found',
            });
        }

        res.status(200).json({
            success: true,
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Public
exports.deleteBook = async (req, res, next) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                error: 'Book not found',
            });
        }

        res.status(200).json({
            success: true,
            data: {},
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Toggle read status
// @route   PATCH /api/books/:id/toggle-read
// @access  Public
exports.toggleRead = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                error: 'Book not found',
            });
        }

        book.isRead = !book.isRead;
        await book.save();

        res.status(200).json({
            success: true,
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get stats
// @route   GET /api/books/stats
// @access  Public
exports.getStats = async (req, res, next) => {
    try {
        const totalBooks = await Book.countDocuments();
        const readBooks = await Book.countDocuments({ isRead: true });
        const unreadBooks = await Book.countDocuments({ isRead: false });
        const avgRating = await Book.aggregate([
            { $group: { _id: null, avgRating: { $avg: '$rating' } } },
        ]);
        const genreCounts = await Book.aggregate([
            { $group: { _id: '$genre', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalBooks,
                readBooks,
                unreadBooks,
                avgRating: avgRating.length > 0 ? avgRating[0].avgRating : 0,
                genreCounts,
            },
        });
    } catch (error) {
        next(error);
    }
};
