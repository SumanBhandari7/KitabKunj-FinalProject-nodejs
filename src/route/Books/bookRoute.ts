// import express from 'express';
// import bookController from '../../controller/Books/bookController';
// import upload from '../../services/multerUpload';
// import { authenticate } from '../../middleware/authentication';
// import { authorize } from '../../middleware/authorize';

// const router = express.Router();

// // Admin-only routes
// router.post('/', authenticate, authorize(['admin']), upload.single('image'), bookController.createBook);
// router.put('/:id', authenticate, authorize(['admin']), upload.single('image'), bookController.updateBook);
// router.delete('/:id', authenticate, authorize(['admin']), bookController.deleteBook);

// // Public routes
// router.get('/', bookController.getAllBooks);
// router.get('/:id', bookController.getBookById);
// router.get('/category/:category', bookController.getBooksByCategory);
// router.get('/bestsellers', bookController.getBestsellers);

// export default router;











import express from 'express';
import BookController from '../../controller/Books/bookController';
import upload from '../../services/multerUpload';

const router = express.Router();

// Create a new book
router.post('/', upload.single('coverImage'), BookController.createBook);

// Get all books
router.get('/', BookController.getAllBooks);

// Get a single book by ID
router.route('/:id').get(BookController.getBookById)
//router.get('/:id', BookController.getBookById);

// Update a book
//router.put('/books/:id', BookController.updateBook);

// Delete a book
//router.delete('/books/:id', BookController.deleteBook);

// Get books by category
router.get('/category/:category', BookController.getBooksByCategory);

// Get bestsellers
router.get('/bestsellers', BookController.getBestsellers);

export default router;