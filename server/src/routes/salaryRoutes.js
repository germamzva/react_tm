import { Router } from "express";

const router = Router();

import {
  addSalary,
  salaryList,
  updateSalary,
  deleteSalary,
} from "../controller/salaryController.js";

router.post("/add", addSalary);
router.get("/", salaryList);
router.put("/update/:id", updateSalary);
router.delete("/delete/:id", deleteSalary);

export default router;
