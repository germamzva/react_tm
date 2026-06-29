import mysql from "mysql2/promise";
import bcrypt from "bcrypt";

// utils
import { errorHandler } from "../utils/errorHandler.js";

// model
import {
  addUserInfo,
  checkUserExists,
  updateUserInfoById,
  checkUserInfoExists,
  updateUserJobType as jobType,
  getAllUsers,
  addNewEmployee as addNew,
  getEmployeeInfoById,
  deleteUserById as deleteById,
  updateUserPrimaryProfileImage,
  //   userAssignTask,
} from "../model/userModel.js";
import {
  taskById,
  getAllTaskByUserId,
  updateTaskStatus,
} from "../model/taskModel.js";

export const addNewEmployee = async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      user_roles,
      username,
      password,
      confirm_password,
      email,
      salary,
      user_job_type,
      dob,
      date_join,
    } = req.body;

    if (
      !firstname ||
      !lastname ||
      !username ||
      !password ||
      !confirm_password ||
      !email
    ) {
      return res
        .status(400)
        .json({ status: 400, msg: "Please fill-in the required fields!" });
    }

    if (password !== confirm_password) {
      return res.status(400).json({
        status: 400,
        msg: "Password and Confirm password did not match!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const data = {
      firstname,
      lastname,
      user_roles,
      username,
      password: hashedPassword,
      email,
      salary,
      user_job_type,
      dob,
      date_join,
    };

    // add new data
    const result = await addNew(data);
    if (result === false) {
      return res
        .status(400)
        .json({ status: 400, msg: "Failed to add new employee!" });
    }
    return res
      .status(200)
      .json({ status: 200, msg: "Successfully added new employee!" });
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};

export const allUsers = async (req, res) => {
  try {
    const result = await getAllUsers();
    // this will exclude the password to be show
    const userData = result.map(({ password, ...user }) => user);
    res.json(userData);
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};

export const addNewsUserInfo = async (req, res) => {
  try {
    const { salary, dob, date_join } = req.body;

    // lets check if the user info already exists to prevent
    // duplication
    const [rowsCheck] = await checkUserInfoExists(req.userId);
    if (rowsCheck.length !== 0) {
      return res.status(400).json({
        status: 400,
        msg: "User info already exists. Please use the update function!",
      });
    }

    // lets insert a new data
    const [result] = await addUserInfo(req.userId, salary, dob, date_join);
    if (result.affectedRows === 0) {
      return res
        .status(400)
        .json({ status: 400, msg: "User info not inserted!" });
    } else {
      return res
        .status(200)
        .json({ status: 200, msg: "User info inserted successfully!" });
    }
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};

export const userInfo = async (req, res) => {
  try {
    const userId = req.userId;

    // check if the user still exists
    const [rowCheck] = await checkUserExists(userId);
    if (rowCheck.length === 0) {
      res.status(400).json({ status: 400, msg: "User is not exists" });
    }
    // exlcude the password and created_at to show to user
    // this for security purpose
    const { password, create_At, ...userData } = rowCheck[0];
    return res.json(userData);
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};
export const updateUserInfo = async (req, res) => {
  try {
    // lets check if the user is still exists in the database
    const [userCheckExist] = await checkUserExists(req.params.userid);
    if (userCheckExist.length === 0) {
      return res.status(400).json({ status: 400, msg: "User is not found!" });
    }

    const {
      firstname,
      lastname,
      username,
      password,
      confirm_password,
      email,
      user_roles,
      salary,
      user_job_type,
      dob,
      date_join,
    } = req.body;

    if (!firstname || !lastname || !username || !email) {
      return res.status(400).json({
        status: 400,
        msg: "Please fill in the required fields!",
      });
    }

    let pass = userCheckExist[0].password;

    if (password || confirm_password) {
      if (password !== confirm_password) {
        return res.status(400).json({
          success: false,
          message: "Passwords do not match",
        });
      }

      pass = await bcrypt.hash(password, 10);
    }
    const userInfo = await getEmployeeInfoById(req.params.userid);
    const newData = [
      firstname || userInfo[0].firstname,
      lastname || userInfo[0].lastname,
      username || userInfo[0].username,
      pass || userInfo[0].password,
      email || userInfo[0].email,
      user_roles || userInfo[0].user_roles,
      salary || userInfo[0].salary,
      user_job_type || userInfo[0].user_job_type,
      dob || userInfo[0].dob,
      date_join || userInfo[0].date_join,
    ];
    // update user info
    const [result1, result2] = await updateUserInfoById(
      newData,
      req.params.userid,
    );
    if (result1[0].affectedRows === 0 || result2[0].affectedRows === 0) {
      return res
        .status(400)
        .json({ status: 400, msg: "User info is not updated!" });
    } else {
      return res
        .status(200)
        .json({ status: 200, msg: "Userinfo updated successfully!" });
    }
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};

export const updateUserJobType = async (req, res) => {
  try {
    const job_type = req.body.user_job_type;

    if (job_type === "" || !job_type) {
      return res
        .status(400)
        .json({ status: 400, msg: "Job type fields is required!" });
    }

    const [result] = await jobType(job_type, req.userId);
    if (result.affectedRows === 0) {
      res.status(400).json({ status: 400, msg: "Job type not updated!" });
    }
    res
      .status(201)
      .json({ status: 200, msg: "Job type successufully update!" });
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};

export const userTasks = async (req, res) => {
  try {
    const result = await getAllTaskByUserId(req.userId);
    res.json(result);
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};

export const updateTaskStatusByTaskId = async (req, res) => {
  try {
    const result = await updateTaskStatus(req.body.status, req.params.taskid);
    if (result.affectedRows === 0) {
      res.status(400).json({ status: 400, msg: "Job status not updated!" });
    }
    res
      .status(200)
      .json({ status: 200, msg: "Job status successfully updated!" });
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};

export const getUserInfoById = async (req, res) => {
  try {
    const result = await getEmployeeInfoById(req.params.userid);
    return res.json(result);
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};

export const deleteUserById = async (req, res) => {
  // deleteById
  try {
    const result = await deleteById(req.params.userid);
    if (result.affectedRows > 0) {
      res.status(400).json({ status: 400, msg: "User not deleted!" });
    }
    res.status(200).json({ status: 400, msg: "User successfully deleted!" });
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};

export const uploadPrimary = async (req, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ status: 400, msg: "No image uploaded!" });
    }

    // const data =
    const result = await updateUserPrimaryProfileImage(
      req.file.filename,
      Number(req.body.userid),
    );
    res.status(200).json({
      status: 200,
      msg: "Image uploaded successfully!",
      image_path: req.file.filename,
    });
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
};
