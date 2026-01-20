import { useEffect, useState } from "react";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";
import { getEmployees } from "./services/api";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);

  const loadEmployees = () => {
    getEmployees().then((res) => setEmployees(res.data));
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="container">
      <h2>Employee Management</h2>
      <AddEmployee refresh={loadEmployees} />
      <EmployeeList employees={employees} />
    </div>
  );
}

export default App;

