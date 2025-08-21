// controllers/Books/oldBookController.ts
import { Request, Response } from 'express';
import OldBook from '../../database/models/oldBook.model';

class OldBookController {
  // Create a new old book

  async createOldBook(req: Request, res: Response) {
    try {
      const { title, author, originalPrice, description, stock } = req.body;
  
      const priceNum = originalPrice ? parseFloat(originalPrice) : 0;
      const stockNum = stock ? parseInt(stock) : 0;
  
      if (isNaN(priceNum) || priceNum < 0) {
        return res.status(400).json({ success: false, message: 'Invalid price value' });
      }
  
      if (isNaN(stockNum) || stockNum < 0) {
        return res.status(400).json({ success: false, message: 'Invalid stock value' });
      }
  
      const imageUrl = req.file ? (req.file as any).path : '';
  
      const newBook = await OldBook.create({
        title,
        author,
        originalPrice: priceNum,
        description,
        stock: stockNum,
        imageUrl
      });
  
      res.status(201).json({
        success: true,
        message: 'Old book created successfully',
        data: newBook
      });
    } catch (error: any) {
      console.error('Error creating old book:', error);
      res.status(500).json({
        success: false,
        message: 'Error creating old book',
        error: error.message
      });
    }
  }
  
  // Get all old books
  async getAllOldBooks(req: Request, res: Response) {
    try {
      const books = await OldBook.findAll();
      res.status(200).json({
        success: true,
        message: 'Old books retrieved successfully',
        data: books
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error retrieving old books',
        error: error.message
      });
    }
  }

  // Get a single old book by ID
  async getOldBookById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const book = await OldBook.findByPk(id);

      if (!book) {
        return res.status(404).json({
          success: false,
          message: 'Old book not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Old book retrieved successfully',
        data: book
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error retrieving old book',
        error: error.message
      });
    }
  }

  // Update an old book
async updateOldBook(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { title, author, originalPrice, description, stock } = req.body; // include stock

    const book = await OldBook.findByPk(id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Old book not found'
      });
    }

    const priceNum = Number(originalPrice);
    if (isNaN(priceNum) || priceNum < 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid price value'
      });
    }

    const stockNum = parseInt(stock);
    if (isNaN(stockNum) || stockNum < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid stock value"
      });
    }

    const imageUrl = req.file ? (req.file as any).path : book.imageUrl;

    await book.update({
      title,
      author,
      originalPrice: priceNum,
      description,
      stock: stockNum, // <-- update stock
      imageUrl
    });
    console.log({
      title,
      author,
      originalPrice: priceNum,
      description,
      stock: stockNum,
      imageUrl
    });
    res.status(200).json({
      success: true,
      message: 'Old book updated successfully',
      data: book
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error updating old book',
      error: error.message
    });
  }
}


  // Delete an old book
  async deleteOldBook(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const deletedRows = await OldBook.destroy({
        where: { id }
      });

      if (deletedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Old book not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Old book deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error deleting old book',
        error: error.message
      });
    }
  }
}

export default new OldBookController();
