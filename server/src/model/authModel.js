import mysql from "mysql2/promise";

// utils
import db from "../utils/db.js";

export const userCheckExists = async (username, email) => {
  const result = db.query(
    "SELECT * FROM `tm_users` WHERE username = ? OR email = ?",
    [username, email],
  );
  return result;
};

export const userLoginCheckExistsWithUsername = async (username) => {
  const result = await db.query(
    "SELECT * FROM `tm_users` WHERE username = ? LIMIT 1",
    [username],
  );
  return result;
};

export const userRegister = async (username, password, email) => {
  const result = await db.query(
    "INSERT INTO `tm_users` (username, password, email) VALUES (?, ?, ?)",
    [username, password, email],
  );
  return result;
};

export const changePassword = async () => {};
