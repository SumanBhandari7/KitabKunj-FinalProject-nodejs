import { Request, Response } from 'express';
import Book from "../../database/models/book.model";



class BookController {
  // Create a new book
  async createBook(req: Request, res: Response) {
    try {
      const bookData = req.body;
       // If an image was uploaded, add its Cloudinary URL
       if (req.file) {
        console.log("Uploaded file:", req.file); // 👀 check this in console
        bookData.image = (req.file as any).path; // Cloudinary returns secure URL
      }
      const newBook = await Book.create(bookData);
      
      res.status(201).json({
        success: true,
        message: 'Book created successfully',
        data: newBook
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error creating book',
        error: error.message
      });
    }
  }

  // Get all books
  async getAllBooks(req: Request, res: Response) {
    try {
      const books = await Book.findAll();
      
      res.status(200).json({
        success: true,
        message: 'Books retrieved successfully',
        data: books
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error retrieving books',
        error: error.message
      });
    }
  }

  // Get a single book by ID
  async getBookById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const book = await Book.findByPk(id);
  
      if (!book) {
        res.status(404).json({
          success: false,
          message: 'Book not found'
        });
        return;
      }
  
      res.status(200).json({
        success: true,
        message: 'Book retrieved successfully',
        data: book
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error retrieving book',
        error: error.message
      });
    }
  }
  

  // Update a book
  async updateBook(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      if (req.file) {
        updateData.image = (req.file as any).path; // Replace old image with new upload
      }

      const [updatedRows] = await Book.update(updateData, {
        where: { id },
      });

      if (updatedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Book not found or no changes made",
        });
      }

      const updatedBook = await Book.findByPk(id);

      res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: updatedBook,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Error updating book",
        error: error.message,
      });
    }
  }

  // Delete a book
  async deleteBook(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      const deletedRows = await Book.destroy({
        where: { id }
      });
      
      if (deletedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Book not found'
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'Book deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error deleting book',
        error: error.message
      });
    }
  }

  // Additional useful methods:

  // Get books by category
  async getBooksByCategory(req: Request, res: Response) {
    try {
      const { category } = req.params;
      const books = await Book.findAll({
        where: { category }
      });
      
      res.status(200).json({
        success: true,
        message: `Books in category ${category} retrieved successfully`,
        data: books
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error retrieving books by category',
        error: error.message
      });
    }
  }

  // Get bestsellers
  async getBestsellers(req: Request, res: Response) {
    try {
      const bestsellers = await Book.findAll({
        where: { isBestseller: true }
      });
      
      res.status(200).json({
        success: true,
        message: 'Bestsellers retrieved successfully',
        data: bestsellers
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error retrieving bestsellers',
        error: error.message
      });
    }
  }
}

export default new BookController();