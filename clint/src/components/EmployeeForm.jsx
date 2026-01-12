import { useEffect, useState } from "react";
import api from "../api/api";
import "../styles/employeeForm.css";

function EmployeeForm({ refresh, editData, setEditData }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    department: "",
    state: "",
    city: "",
    pincode: "",
    address: "",
    isPermanent: false,
    profilePic: null,
  });

  /* ================= EDIT DATA LOAD ================= */
  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name || "",
        email: editData.email || "",
        phone: editData.phone || "",
        gender: editData.gender || "",
        department: editData.department || "",
        state: editData.state || "",
        city: editData.city || "",
        pincode: editData.pincode || "",
        address: editData.address || "",
        isPermanent: editData.isPermanent || false,
        profilePic: null,
      });
    }
  }, [editData]);

  /* ================= CHANGE HANDLER ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  /* ================= FILE ================= */
  const handleFile = (e) => {
    setForm({ ...form, profilePic: e.target.files[0] });
  };

  /* ================= SUBMIT ================= */
  const submit = async () => {
    try {
      const fd = new FormData();

      Object.keys(form).forEach((key) => {
        if (form[key] !== null) {
          fd.append(key, form[key]);
        }
      });

      if (editData) {
        await api.put(`/employees/${editData._id}`, fd);
        alert("Employee Updated Successfully");
        setEditData(null);
      } else {
        await api.post("/employees", fd);
        alert("Employee Added Successfully");
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        gender: "",
        department: "",
        state: "",
        city: "",
        pincode: "",
        address: "",
        isPermanent: false,
        profilePic: null,
      });

      refresh();
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="employee-card">
      <h3>{editData ? "Update Employee" : "Add Employee"}</h3>

      <div className="form-grid">
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />

        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
        />

        <div className="gender-box">
          <label>
            <input
              type="radio"
              name="gender"
              value="M"
              checked={form.gender === "M"}
              onChange={handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="F"
              checked={form.gender === "F"}
              onChange={handleChange}
            />
            Female
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Other"
              checked={form.gender === "Other"}
              onChange={handleChange}
            />
            Other
          </label>
        </div>

        <input
          name="state"
          placeholder="State"
          value={form.state}
          onChange={handleChange}
        />

        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        <input
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Full Address"
          value={form.address}
          onChange={handleChange}
        />

        <div className="checkbox-box">
          <input
            type="checkbox"
            name="isPermanent"
            checked={form.isPermanent}
            onChange={handleChange}
          />
          <span>Permanent Employee</span>
        </div>

        <div className="file-input">
          <input type="file" onChange={handleFile} />
        </div>

        <div className="action-buttons">
          <button className="btn btn-primary" onClick={submit}>
            {editData ? "Update Employee" : "Save Employee"}
          </button>

          {editData && (
            <button
              className="btn btn-secondary"
              onClick={() => setEditData(null)}
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmployeeForm;
