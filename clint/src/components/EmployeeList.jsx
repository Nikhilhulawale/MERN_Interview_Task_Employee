import "../styles/employeeList.css";

function EmployeeList({ data, onDelete, onEdit }) {
  return (
    <div className="employee-list">
      <h3>Employee List</h3>

      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Gender</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: 20 }}>
                No employees found
              </td>
            </tr>
          ) : (
            data.map((emp) => (
              <tr key={emp._id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>{emp.gender}</td>
                <td>
                  <button
                    className="action-btn edit-btn"
                    onClick={() => onEdit(emp)}
                  >
                    Edit
                  </button>

                  <button
                    className="action-btn delete-btn"
                    onClick={() => onDelete(emp._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
