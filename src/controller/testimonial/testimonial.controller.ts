import { Request, Response } from 'express';
import Testimonial from '../../database/models/testimonial.model';

export class TestimonialController {
  // ✅ Create a testimonial
  static async create(req: Request, res: Response) {
    const { fullName, email, phoneNumber, message } = req.body;

    if (!fullName || !email || !message) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    try {
      const testimonial = await Testimonial.create({
        fullName,
        email,
        phoneNumber,
        message,
      });

      res.status(201).json({
        message: "Testimonial created successfully",
        testimonial,
      });
    } catch (error) {
      console.error("Create Error:", error);
      res.status(500).json({ message: "Error creating testimonial" });
    }
  }

  // ✅ Get all testimonials
  static async getAll(req: Request, res: Response) {
    try {
      const testimonials = await Testimonial.findAll({
        order: [['createdAt', 'DESC']], // newest first
      });

      res.status(200).json(testimonials);
    } catch (error) {
      console.error("Fetch Error:", error);
      res.status(500).json({ message: "Error fetching testimonials" });
    }
  }

  // ✅ Delete a testimonial
  static async delete(req: Request, res: Response) {
    const { id } = req.params;

    try {
      const deletedRows = await Testimonial.destroy({ where: { id } });

      if (deletedRows === 0) {
        return res.status(404).json({ message: "Testimonial not found" });
      }

      res.status(200).json({ message: "Testimonial deleted successfully" });
    } catch (error) {
      console.error("Delete Error:", error);
      res.status(500).json({ message: "Error deleting testimonial" });
    }
  }
}







// import { Request, Response } from 'express';
// import Testimonial from '../../database/models/testimonial.model';

// export class TestimonialController {
//   // ✅ Submit a testimonial
//   static async submit(req: Request, res: Response) {
//     const { fullName, email, phoneNumber, message } = req.body;

//     if (!fullName || !email || !message) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     try {
//       const testimonial = await Testimonial.create({
//         fullName,
//         email,
//         phoneNumber,
//         message
//       });

//       res.status(201).json({
//         message: "Testimonial submitted successfully",
//         testimonial
//       });
//     } catch (error) {
//       console.error("Submit Error:", error);
//       res.status(500).json({ message: "Error submitting testimonial" });
//     }
//   }

//   // ✅ Get approved testimonials
//   static async getApproved(req: Request, res: Response) {
//     try {
//       const testimonials = await Testimonial.findAll({
//         where: { approved: true },
//       });

//       res.status(200).json(testimonials);
//     } catch (error) {
//       console.error("Fetch Error:", error);
//       res.status(500).json({ message: "Could not fetch testimonials" });
//     }
//   }

//   // ✅ Admin approval of a testimonial
//   static async approve(req: Request, res: Response) {
//     const { id } = req.params;

//     try {
//       const [updatedRows] = await Testimonial.update(
//         { approved: true },
//         { where: { id } }
//       );

//       if (updatedRows === 0) {
//         return res.status(404).json({ message: "Testimonial not found" });
//       }

//       res.status(200).json({ message: "Testimonial approved" });
//     } catch (error) {
//       console.error("Approval Error:", error);
//       res.status(500).json({ message: "Approval failed" });
//     }
//   }
// }
