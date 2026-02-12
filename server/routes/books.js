const express = require('express');
const router = express.Router();
const {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook,
    toggleRead,
    getStats,
} = require('../controllers/bookController');

// Stats route (must be before /:id)
router.get('/stats', getStats);

router.route('/').get(getBooks).post(createBook);
router.route('/:id').get(getBook).put(updateBook).delete(deleteBook);
router.patch('/:id/toggle-read', toggleRead);

module.exports = router;
