import mysql from "mysql2/promise";

// util
import db from "../utils/db.js";

// tables
const tbl = "tm_task_comments";
const tbl2 = "tm_task_attachments";
const tbl3 = "tm_users_info";

export const getCommentsByTaskId = async (taskid) => {
  const [comments] = await db.query(
    `
    SELECT
      c.comment_id,
      c.comment,
      c.taskId,
      c.userId,
      c.createdAt,
      ui.firstname,
      ui.lastname,
      ui.primary_image,
      GROUP_CONCAT(ta.filename) AS images
    FROM ${tbl} c
    LEFT JOIN ${tbl2} ta ON c.comment_id = ta.commentId
    LEFT JOIN ${tbl3} ui ON c.userId = ui.userId
    WHERE c.taskId = ?
    GROUP BY
      c.comment_id,
      c.comment,
      c.taskId,
      c.userId,
      c.createdAt
    ORDER BY c.createdAt DESC
    `,
    [taskid],
  );

  return comments.map((comment) => ({
    ...comment,
    images: comment.images ? comment.images.split(",") : [],
  }));
};

export const getCommentsById = async (comment_id) => {
  const [result] = await db.query(`SELECT * FROM ${tbl} WHERE comment_id = ?`, [
    comment_id,
  ]);
  return result[0];
};

export const addComment = async (commentData) => {
  const { comment, userId, taskId, attachment } = commentData;

  const [commentResult] = await db.query(
    `INSERT INTO ${tbl} (taskId, userId, comment) VALUES (?, ?, ?)`,
    [taskId, userId, comment],
  );

  const queries = [];

  if (attachment) {
    let attachments = [];
    try {
      attachments = JSON.parse(attachment);
    } catch (e) {
      attachments = Array.isArray(attachment) ? attachment : [attachment];
    }

    for (const filename of attachments) {
      if (filename) {
        queries.push(
          db.query(`INSERT INTO ${tbl2} (commentId, filename) VALUES (?, ?)`, [
            commentResult.insertId,
            filename,
          ]),
        );
      }
    }
  }

  if (queries.length > 0) {
    await Promise.all(queries);
  }

  return commentResult;
};

export const updateCommentById = async (commentid, comment) => {};

export const deleteCommentById = async (comment_id) => {
  const [rows] = await db.query(`DELETE FROM ${tbl} WHERE comment_id = ?`, [
    comment_id,
  ]);
  return rows;
};
