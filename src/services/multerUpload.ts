import multer from "multer";
import { storage } from "./cloudinaryConfig";
import { Request } from "express";

const upload = multer({
  storage,
  fileFilter: (req: Request, file: Express.Multer.File, cb) => {
    const allowedFileTypes = ["image/png", "image/jpeg", "image/jpg"];
    if (allowedFileTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only .png, .jpg and .jpeg image formats are supported!"));
    }
  },
  limits: {
    fileSize: 4 * 1024 * 1024, // 4 MB
  },
});

export default upload;
