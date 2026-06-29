import mysql from "mysql2/promise";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// utils
import { errorHandler } from "../utils/errorHandler.js";
import db from "../utils/db.js";

// model
import {
  userRegister as register,
  changePassword,
  userCheckExists,
  userLoginCheckExistsWithUsername,
} from "../model/authModel.js";

export const userRegister = async (req, res) => {
  try {
    const { username, password, conpassword, email } = req.body;
    if (username == "" || !username) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Username is required!",
      });
    }
    if (email == "" || !email) {
      return res
        .status(400)
        .json({ status: 400, success: false, message: "Email is required!" });
    }
    if (password == "" || !password) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Password is required!",
      });
    }
    if (conpassword !== password) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Password did not match",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // lets check if the user is already exists
    const [rowsCheck] = await userCheckExists(username, email);
    if (rowsCheck.length !== 0) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Opps! your email or username already exists in our database!",
      });
    }

    // lets insert the user data
    const [result] = await register(username, hashedPassword, email);

    if (result.affectedRows === 0) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "User data not inserted!",
      });
    } else {
      return res.status(201).json({
        status: 201,
        success: true,
        message: "User successfully registered!",
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const userLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username && !password) {
      return res.status(401).json({
        status: 401,
        success: false,
        message: "Username and Password is required!",
      });
    }

    // lets check if the user is already exists
    const [rowsCheck] = await userLoginCheckExistsWithUsername(username);
    if (rowsCheck.length === 0) {
      return res.status(401).json({
        status: 401,
        success: false,
        message: "User account not found!",
      });
    }

    const user = rowsCheck[0];

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: 401,
        success: false,
        message: "Invalid username or password",
      });
    } else {
      const token = jwt.sign(
        {
          userId: user.userId,
          roles: user.user_roles,
          username: user.username,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "2d",
        },
      );
      res.cookie("tmAuthToken", token, { httpOnly: true });
      // res.cookie("tmAuthToken", token, {
      //   httpOnly: true,
      //   // secure: process.env.NODE_ENV === "production",
      //   sameSite: "strict",
      //   maxAge: 2 * 24 * 60 * 60 * 1000, // 2 days
      // });
      res.status(200).json({
        status: 200,
        success: true,
        message: "Login successfully",
        other: {
          userId: user.userId,
          username: user.username,
          user_roles: user.user_roles,
        },
      });
    }
  } catch (err) {
    return res
      .status(500)
      .json({ status: 500, success: false, message: err.message });
  }
};

export const userChangePassword = async (req, res) => {};

export const userLogout = async (req, res) => {
  res.clearCookie("tmAuthToken");
  res.json({ message: "You are now logout successful" });
};
