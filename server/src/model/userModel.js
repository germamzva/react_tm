import mysql from "mysql2/promise";

// utils
import db from "../utils/db.js";

// database tables
const tbl1 = "tm_users";
const tbl2 = "tm_users_info";
const tbl3 = "tm_users_tasks";

// get all users
export const getAllUsers = async () => {
  const [rows] = await db.query(
    `SELECT 
      u.userId, 
      u.user_roles, 
      u.email, 
      u.activate, 
      u.username, 
      u.password,
      ui.userId, 
      ui.firstname, 
      ui.lastname, 
      ui.primary_image,
      ui.salary, 
      ui.user_job_type, 
      ui.dob, 
      ui.date_join 
    FROM ${tbl1} u 
    JOIN ${tbl2} ui 
    ON u.userId = ui.userId 
    WHERE u.user_roles = 'employee'`,
  );
  return rows;
};

export const addNewEmployee = async (data) => {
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
  } = data;
  const [result] = await db.query(
    `INSERT INTO ${tbl1} (user_roles, username, password, email) VALUES(?, ?, ?, ?)`,
    [user_roles, username, password, email],
  );
  if (!result.insertId) {
    return false;
  }

  await db.query(
    `INSERT INTO ${tbl2} (
        userId, 
        firstname, 
        lastname, 
        salary, 
        user_job_type, 
        dob, 
        date_join) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      result.insertId,
      firstname,
      lastname,
      salary,
      user_job_type,
      dob,
      date_join,
    ],
  );
  return true;
};

export const addUserInfo = async (userId, salary, dob, date_join) => {
  const result = await db.query(
    `INSERT INTO ${tbl2} (
      userId, 
      salary, 
      dob, 
      date_join) 
    VALUES (?, ?, ?, ?)`,
    [userId, salary, dob, date_join],
  );
  return result;
};

export const checkUserExists = async (userId) => {
  const result = await db.query(`SELECT * FROM ${tbl1} WHERE userId = ?`, [
    userId,
  ]);
  return result;
};

export const checkUserInfoExists = async (userId) => {
  const result = await db.query(`SELECT * FROM ${tbl2} WHERE userId = ?`, [
    userId,
  ]);
  return result;
};

export const updateUserJobType = async (job_type, userId) => {
  const result = await db.query(
    `UPDATE ${tbl2} SET user_job_type = ? WHERE userID = ?`,
    [job_type, userId],
  );
  return result;
};

export const updateUserInfoById = async (data, userId) => {
  const [
    firstname,
    lastname,
    username,
    password,
    email,
    user_roles,
    salary,
    user_job_type,
    dob,
    date_join,
  ] = data;
  const update1 = [username, password, email];
  const update2 = [firstname, lastname, salary, user_job_type, dob, date_join];
  const [result1, result2] = await Promise.all([
    db.query(
      `UPDATE ${tbl1} 
      SET 
        username = ?, 
        password = ?, 
        email = ?, 
        create_At = NOW() 
      WHERE userId = ?`,
      [...update1, userId],
    ),
    db.query(
      `UPDATE ${tbl2} 
      SET 
        firstname = ?, 
        lastname = ?, 
        salary = ?, 
        user_job_type = ?, 
        dob = ?, 
        date_join = ?, 
        create_At = NOW() 
      WHERE userId = ?`,
      [...update2, userId],
    ),
  ]);
  return [result1, result2];
};

export const userAssignTask = async (taskId, userId) => {
  const result = await db.query(
    `INSERT INTO ${tbl3} (taskId, assign_userId) VALUES (?, ?)`,
    [taskId, userId],
  );
  return result;
};

export const updateAssignTask = async (taskId, userId) => {
  const [rows] = await db.query(`SELECT * FROM ${tbl3} WHERE taskId = ?`, [
    taskId,
  ]);

  let result;

  if (rows.length > 0) {
    result = await db.query(
      `UPDATE ${tbl3} SET assign_userId = ? WHERE taskId = ?`,
      [userId, taskId],
    );
  } else {
    result = await db.query(
      `INSERT INTO ${tbl3} (taskId, assign_userId) VALUES (?, ?)`,
      [taskId, userId],
    );
  }
  return result;
};

export const getEmployeeInfoById = async (userid) => {
  const [result] = await db.query(
    `SELECT 
      u.userId, 
      u.user_roles, 
      u.email, 
      u.activate, 
      u.username, 
      ui.userId, 
      ui.firstname, 
      ui.lastname, 
      ui.primary_image,
      ui.salary, 
      ui.user_job_type, 
      ui.dob, 
      ui.date_join 
    FROM ${tbl1} u 
    JOIN ${tbl2} ui 
    ON u.userId = ui.userId 
    WHERE u.userId = ?`,
    [userid],
  );
  return result;
};

export const deleteUserById = async (userid) => {
  const [result1, result2] = await Promise.all([
    db.query(`DELETE FROM ${tbl1} WHERE userId = ?`, [userid]),
    db.query(`DELETE FROM ${tbl2} WHERE userId = ?`, [userid]),
  ]);
  return { result1, result2 };
};

export const updateUserPrimaryProfileImage = async (image_url, userid) => {
  const [result] = await db.query(
    `UPDATE ${tbl2} SET primary_image = ? WHERE userId = ?`,
    [image_url, userid],
  );
  return result;
};
