import { Router } from "express";

const router = Router();

import {
  createTask,
  getAllTasks,
  getTaskById,
  deleteTaskById,
  deleteTaskManyByIds,
  updateTaskById,
} from "../controller/taskController.js";

router.post("/create_task", createTask);
router.get("/all", getAllTasks);
router.get("/:id", getTaskById);
router.delete("/delete/:id", deleteTaskById);
router.delete("/delete_many/:users", deleteTaskManyByIds);
router.put("/update/:id", updateTaskById);

export default router;
