// import { Request, Response } from 'express';
// import Cart from '../../database/models/cart.model';
// import Book from '../../database/models/book.model';

// export class CartController {
//   // Add item to cart
//   static async addToCart(req: Request, res: Response) {
//     const { userId, bookId, quantity } = req.body;

//     if (!userId || !bookId || !quantity) {
//       return res.status(400).json({ message: "Missing fields." });
//     }

//     try {
//       const cartItem = await Cart.create({ userId, bookId, quantity });
//       res.status(201).json({ message: "Item added to cart", cartItem });
//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ message: "Failed to add to cart" });
//     }
//   }

//   // Get all items for a user
//   static async getUserCart(req: Request, res: Response) {
//     const { userId } = req.params;

//     try {
//       const items = await Cart.findAll({
//         where: { userId },
//         include: [Book]
//       });
//       res.status(200).json(items);
//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ message: "Could not fetch cart items" });
//     }
//   }

//   // Remove a book from cart
//   static async removeFromCart(req: Request, res: Response) {
//     const { id } = req.params;

//     try {
//       await Cart.destroy({ where: { id } });
//       res.status(200).json({ message: "Item removed from cart" });
//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ message: "Failed to remove cart item" });
//     }
//   }
// }
