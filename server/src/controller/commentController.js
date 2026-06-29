// query model
import {
  addComment,
  getCommentsByTaskId,
  deleteCommentById,
  getCommentsById,
} from "../model/commentModel.js";
import { getAllTaskByUserId } from "../model/taskModel.js";

export const getCommentsWithTaskId = async (req, res) => {
  try {
    const { taskId } = req.params;
    const comments = await getCommentsByTaskId(taskId);
    return res.status(200).json({
      status: 200,
      data: comments,
    });
  } catch (error) {
    return res.status(500).json({ status: 500, message: error.message });
  }
};
export const addCommentByTask = async (req, res) => {
  try {
    const { comment, userId, taskId } = req.body;
    const uploadFile =
      req.files && req.files.length
        ? JSON.stringify(req.files.map((file) => file.filename))
        : null;

    const result = await addComment({
      comment,
      userId,
      taskId,
      attachment: uploadFile,
    });

    if (!result || !result.affectedRows) {
      return res.status(400).json({
        status: 400,
        message: "Failed to add comment",
      });
    }

    return res.status(200).json({
      status: 200,
      message: "Comment sent!",
    });
  } catch (error) {
    return res.status(500).json({ status: 500, message: error.message });
  }
};
export const updateCommentById = async (req, res) => {};
export const deleteComment = async (req, res) => {
  try {
    const comments = await getCommentsById(req.params.comment_id);
    if (!comments) {
      return res.status(404).json({
        status: 404,
        message: "Comments not found!",
      });
    }

    if (comments.userId !== req.userId) {
      return res.status(403).json({
        status: 403,
        message: "You can only delete your own comments",
      });
    }

    await deleteCommentById(req.params.comment_id);

    return res.status(200).json({
      status: 200,
      message: "Comment successfully deleted!",
    });
  } catch (error) {
    return res.status(500).json({ status: 500, message: error.message });
  }
};
