import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// mongoose
//   .connect("mongodb://localhost:27017/employeeDBtest")
//   .then(() => console.log("MongoDB Connected"))
//   .catch(err => console.log(err));

mongoose
  .connect("mongodb+srv://nikhilhulawale18_db_user:nikhil%4018@cluster0.2zivetb.mongodb.net/employeeDBtest")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
