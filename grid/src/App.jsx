// src/App.jsx
import React from "react";
import employees from "./data";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1>  Employee Directory</h1>
      <div className="grid-container">
        {employees.map((emp) => (
          <div className="card" key={emp.id}>
            <h3>{emp.name}</h3>
            <p><strong>Role:</strong> {emp.role}</p>
            <p><strong>Department:</strong> {emp.department}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

