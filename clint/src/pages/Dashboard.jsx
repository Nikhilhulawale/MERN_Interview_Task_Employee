import { useEffect, useState } from "react";
import api from "../api/api";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [editData, setEditData] = useState(null); // 👈 important

  const loadEmployees = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const deleteEmployee = async (id) => {
    if (window.confirm("Delete employee?")) {
      await api.delete(`/employees/${id}`);
      loadEmployees();
    }
  };

  return (
    <>
      <EmployeeForm
        refresh={loadEmployees}
        editData={editData}
        setEditData={setEditData}
      />

      <EmployeeList
        data={employees}
        onDelete={deleteEmployee}
        onEdit={setEditData}   // 👈 pass edit function
      />
    </>
  );
}

export default Dashboard;
