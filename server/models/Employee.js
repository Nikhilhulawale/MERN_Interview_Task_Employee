import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  profilePic: String,
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  gender: { type: String, required: true },
  department: String,
  state: String,
  city: String,
  pincode: String,
  address: String,
  isPermanent: Boolean
});

export default mongoose.model("Employee", employeeSchema);
