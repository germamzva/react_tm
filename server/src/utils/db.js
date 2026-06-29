import mysql from "mysql2/promise";

// export const db_conn = async () => {
//   try {
//     const connection = await mysql.createConnection({
//       host: "localhost",
//       user: "root",
//       database: "task_management",
//     });
//     console.log("Connected to MySQL database.");
//     return connection;
//   } catch (err) {
//     console.error("Database connection failed: " + err.message);
//     throw err;
//   }
// };

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "task_management",
});

export default db;
