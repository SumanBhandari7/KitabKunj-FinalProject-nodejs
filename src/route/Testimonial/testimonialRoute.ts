// routes/testimonialRoute.ts
import express, { Router } from 'express';
import { TestimonialController } from '../../controller/testimonial/testimonial.controller';
import asyncErrorHandler from '../../services/asyncErrorHandler';

const router: Router = express.Router();

// ✅ Create testimonial + Get all testimonials
router
  .route('/')
  .post(asyncErrorHandler(TestimonialController.create))
  .get(asyncErrorHandler(TestimonialController.getAll));

// ✅ Delete testimonial
router
  .route('/:id')
  .delete(asyncErrorHandler(TestimonialController.delete));

export default router;











// // routes/testimonialRoutes.ts
// import express,{ Router } from 'express';
// import { TestimonialController } from '../../controller/testimonial/testimonial.controller';
// import asyncErrorHandler from '../../services/asyncErrorHandler';

// const router: Router = express.Router();

//   router
//   .route('/')
//   .post(asyncErrorHandler(TestimonialController.submit))
//   .get(asyncErrorHandler(TestimonialController.getApproved));

// router
//   .route('/:id/approve')
//   .patch(asyncErrorHandler(TestimonialController.approve));

// export default router;

