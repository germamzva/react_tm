import multer from "multer";
import path from "path";

// profile image
const profile_uploads = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/"); // Ensure this folder exists in your project root
  },
  filename: (req, file, cb) => {
    // Unique filename using timestamp + original name
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

export const profile_storage = multer({ storage: profile_uploads });

// comment attachment
const comment_uploads = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/upload_comments/"); // Ensure this folder exists in your project root
  },
  filename: (req, file, cb) => {
    // Unique filename using timestamp + original name
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

export const comment_storage = multer({ storage: comment_uploads });
