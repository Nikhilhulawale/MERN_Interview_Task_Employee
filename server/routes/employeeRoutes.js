import express from "express";
import Employee from "../models/Employee.js";
import upload from "../utils/multer.js";

const router = express.Router();

// CREATE
router.post("/", upload.single("profilePic"), async (req, res) => {
  const data = {
    ...req.body,
    profilePic: req.file ? req.file.filename : ""
  };

  const employee = new Employee(data);
  await employee.save();
  res.json(employee);
});

// READ
router.get("/", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(employee);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

export default router;
