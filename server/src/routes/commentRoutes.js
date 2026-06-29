import { Router } from "express";

const router = Router();

import { comment_storage } from "../utils/upload.js";

// controller
import {
  addCommentByTask,
  getCommentsWithTaskId,
  deleteComment,
  updateCommentById,
} from "../controller/commentController.js";

router.get("/:taskId", getCommentsWithTaskId);
router.post(
  "/add_comment",
  comment_storage.array("attachment", 10),
  addCommentByTask,
);
router.put("/update/:id", updateCommentById);
router.delete("/delete/:comment_id", deleteComment);

export default router;
