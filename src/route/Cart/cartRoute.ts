// // routes/cartRoutes.ts
// import express,{ Router } from 'express';
// import { CartController } from '../../controller/Cart/cartController';
// import asyncErrorHandler from '../../services/asyncErrorHandler';

// const router: Router = express.Router();

// router
//   .route('/')
//   .post(asyncErrorHandler(CartController.addToCart));

// router
//   .route('/:userId')
//   .get(asyncErrorHandler(CartController.getUserCart));

// router
//   .route('/:id')
//   .delete(asyncErrorHandler(CartController.removeFromCart));

// export default router;
