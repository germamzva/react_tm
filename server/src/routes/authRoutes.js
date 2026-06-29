import { Router } from "express";

const router = Router();

import {
  userRegister,
  userLogin,
  userLogout,
  userChangePassword
} from "../controller/authController.js";

router.post("/register", userRegister);
router.post("/login", userLogin);
router.post('/change_password', userChangePassword);
router.post("/logout", userLogout);

export default router;
