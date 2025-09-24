// src/components/FilterModal.jsx
import { useState, useEffect } from "react";
import "../styles/FilterModal.css";

export default function FilterModal({ initial, onApply, onClose }) {
  const [firstName, setFirstName] = useState(initial.firstName || "");
  const [lastName, setLastName] = useState(initial.lastName || "");
  const [email, setEmail] = useState(initial.email || "");
  const [department, setDepartment] = useState(initial.department || "");

  useEffect(() => {
    setFirstName(initial.firstName || "");
    setLastName(initial.lastName || "");
    setEmail(initial.email || "");
    setDepartment(initial.department || "");
  }, [initial]);

  function apply() {
    onApply({ firstName, lastName, email, department });
    onClose();
  }

  function clearAll() {
    setFirstName("");
    setLastName("");
    setEmail("");
    setDepartment("");
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Filters</h3>
        <div className="form">
          <label>
            First name
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>
          <label>
            Last name
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </label>
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Department
            <input
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="btn cancel" onClick={clearAll}>
              Clear
            </button>
            <div style={{ flex: 1 }} />
            <button className="btn" onClick={onClose}>
              Close
            </button>
            <button className="btn primary" onClick={apply}>
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
