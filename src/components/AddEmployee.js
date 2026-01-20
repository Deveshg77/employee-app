import { useState } from "react";
import { addEmployee } from "../services/api";

function AddEmployee({ refresh }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    addEmployee({ name, role })
      .then(() => {
        alert("Employee Added");
        setName("");
        setRole("");
        refresh();
      });
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        required
      />
      <button>Add</button>
    </form>
  );
}

export default AddEmployee;
