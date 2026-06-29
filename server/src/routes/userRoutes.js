import { Router } from "express";

const router = Router();

// utils
import { profile_storage } from "../utils/upload.js";

// controller
import {
  // assignTask,
  addNewEmployee,
  allUsers,
  // addNewsUserInfo,
  userInfo,
  updateUserInfo,
  updateUserJobType,
  userTasks,
  updateTaskStatusByTaskId,
  getUserInfoById,
  deleteUserById,
  uploadPrimary,
} from "../controller/userController.js";

router.post("/add_employee", addNewEmployee);
// router.post("/add_info", addNewsUserInfo);
router.get("/get_info/:userid", getUserInfoById);
router.get("/all", allUsers);
// router.get("/user_info", userInfo);
router.get("/tasks", userTasks);
// router.patch("/update_job_type", updateUserJobType);
router.patch(
  "/upload_primary",
  profile_storage.single("primary_image"),
  uploadPrimary,
);
router.patch("/update_task_status/:taskid", updateTaskStatusByTaskId);
router.put("/update_info/:userid", updateUserInfo);
router.delete("/delete/:userid", deleteUserById);

export default router;
