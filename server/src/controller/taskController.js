// utils
import { errorHandler } from "../utils/errorHandler.js";

// model
import {
  getAllTasks as tasks,
  taskCheckExists,
  taskById,
  deleteTaskById as deleteById,
  updateTaskById as updateById,
  addTask,
} from "../model/taskModel.js";
import { userAssignTask, updateAssignTask } from "../model/userModel.js";

export const createTask = async (req, res) => {
  try {
    const { task_title, task_description, assignee, status, timeline } =
      req.body;

    if (!task_title || !task_description || !assignee) {
      return res
        .status(400)
        .json({ success: false, msg: "Please fill-in the required fields" });
    }

    const [result] = await addTask(
      task_title,
      task_description,
      assignee,
      status,
      timeline,
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ success: false, msg: "Task not created" });
    } else {
      // assign tasks
      await userAssignTask(result.insertId, assignee);
      return res.status(201).json({
        success: true,
        msg: "Task successfully created and assinged!",
      });
    }
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const getAllTasks = async (req, res) => {
  try {
    const [rows] = await tasks();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const taskId = req.params.id;

    // let's check if the rows still exists
    const [taskExists] = await taskCheckExists(taskId);
    if (taskExists.length === 0) {
      return res
        .status(400)
        .json({ success: false, msg: "Task is not exists" });
    }

    const [rows] = await taskById(taskId);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const deleteTaskById = async (req, res) => {
  try {
    const taskId = req.params.id;

    // let's check if the rows still exists
    const [taskExists] = await taskCheckExists(taskId);
    if (taskExists.length === 0) {
      return res
        .status(400)
        .json({ success: false, msg: "Task is not exists" });
    }

    const deleteResult = await deleteById(taskId);
    if (
      deleteResult.result1[0].affectedRows !== 1 &&
      deleteResult.result2[0].affectedRows !== 1
    ) {
      res.status(400).json({ success: false, msg: "Task not deleted!" });
    } else {
      res
        .status(200)
        .json({ success: true, msg: "Task deleted successfully!" });
    }
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const deleteTaskManyByIds = async (req, res) => {};

export const updateTaskById = async (req, res) => {
  try {
    const taskId = req.params.id;
    const { task_title, task_description, assignee, status, timeline } =
      req.body;
    // required fields
    if (!task_title || !task_description || !assignee || !status || !timeline) {
      return res
        .status(400)
        .json({ success: false, msg: "Please fill-in the required fields" });
    }

    // let's check if the rows still exists
    const [rows] = await taskCheckExists(taskId);
    if (rows.length === 0) {
      res.status(400).json({ success: false, msg: "Task is not exists" });
    }

    const data = [
      task_title ?? rowsCheck["task_title"],
      task_description ?? rowsCheck["task_description"],
      assignee ?? rowsCheck["assignee"],
      status ?? rowsCheck["status"],
      timeline ?? rowsCheck["timeline"],
    ];

    const [result] = await updateById(data, taskId);
    if (result.affectedRows === 0) {
      return res.status(400).json({ success: false, msg: "Task not updated!" });
    } else {
      // update assign task
      await updateAssignTask(taskId, assignee);
      return res
        .status(200)
        .json({ success: true, msg: "Task updated successfully!" });
    }
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
