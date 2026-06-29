import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";

// utils
import db from "../src/utils/db.js";
import { verifyToken } from "../src/utils/verify.js";

const app = express();

const port = process.env.PORT || 2200;

// CORS must come first
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(bodyParser.json());
app.use(cookieParser());
app.use("/uploads", express.static("public/uploads"));
app.use("/comment_uploads", express.static("public/upload_comments"));

// main route
app.get("/api", (req, res) => {
  res.send("Welcome to task Management API");
});

// routes
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import salaryRoutes from "./routes/salaryRoutes.js";

// middlerware
app.use("/api/task", verifyToken, taskRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/user", verifyToken, userRoutes);
app.use("/api/comment", verifyToken, commentRoutes);
app.use("/api/salary", salaryRoutes);

app.listen(port, () => {
  console.log(`Task management backend app is running on ${port}`);
});
