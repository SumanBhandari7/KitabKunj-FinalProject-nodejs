import express from 'express';
import OldBookController from '../../controller/Books/oldBookCOntroller';
import upload from '../../services/multerUpload'; // for image upload
import asyncErrorHandler from '../../services/asyncErrorHandler';

const router = express.Router();

// Create a new old book
router.post(
  '/',
  upload.single('image'),
  asyncErrorHandler(OldBookController.createOldBook.bind(OldBookController))
);

// Get all old books
router.get(
  '/',
  asyncErrorHandler(OldBookController.getAllOldBooks.bind(OldBookController))
);

// Get a single old book by ID
router.get(
  '/:id',
  asyncErrorHandler(OldBookController.getOldBookById.bind(OldBookController))
);

// Update an old book by ID
router.put(
  '/:id',
  upload.single('image'),
  asyncErrorHandler(OldBookController.updateOldBook.bind(OldBookController))
);

// Delete an old book by ID
router.delete(
  '/:id',
  asyncErrorHandler(OldBookController.deleteOldBook.bind(OldBookController))
);

export default router;
