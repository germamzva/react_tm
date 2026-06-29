import mysql from "mysql2/promise";

// util
import db from "../utils/db.js";

// tables
const tbl = "tm_tasks";
const tbl2 = "tm_users_tasks";

export const getAllTasks = async () => {
  const result = await db.query(`SELECT * FROM ${tbl}`);
  return result;
};

export const getAllTaskByUserId = async (userid) => {
  const status = ["completed", "pending", "on_progress", "blocking"];
  const [rows] = await db.query(
    `SELECT t.* FROM ${tbl2} ut
     JOIN ${tbl} t ON ut.taskId = t.taskId
     WHERE ut.assign_userId = ? AND t.status IN (?, ?, ?, ?)`,
    [userid, ...status],
  );
  return rows;
};

export const addTask = async (
  task_title,
  task_description,
  assignee,
  status,
  timeline,
) => {
  const result = await db.query(
    "INSERT INTO `tm_tasks` (task_title, task_description, assignee, status, timeline) VALUES (?, ?, ?, ?, ?)",
    [task_title, task_description, assignee, status, timeline],
  );
  return result;
};

export const taskCheckExists = async (taskId) => {
  const result = await db.query(`SELECT * FROM ${tbl} WHERE taskId = ?`, [
    taskId,
  ]);
  return result;
};

export const taskById = async (taskId) => {
  const result = await db.query(`SELECT * FROM ${tbl} WHERE taskId = ?`, [
    taskId,
  ]);
  return result;
};

export const deleteTaskById = async (taskId) => {
  const [result1, result2] = await Promise.all([
    db.query(`DELETE FROM ${tbl} WHERE taskId = ?`, [taskId]),
    db.query(`DELETE FROM ${tbl2} WHERE taskId = ?`, [taskId]),
  ]);

  return { result1, result2 };
};

export const updateTaskById = async (data, taskId) => {
  const result = await db.query(
    `UPDATE ${tbl} SET task_title = ?, task_description = ?, assignee = ?, status = ?, timeline = ? WHERE taskId = ?`,
    [...data, taskId],
  );
  return result;
};

export const updateTaskStatus = async (status, taskid) => {
  const result = await db.query(
    `UPDATE ${tbl} SET status = ? WHERE taskId = ?`,
    [status, taskid],
  );
  return result;
};
