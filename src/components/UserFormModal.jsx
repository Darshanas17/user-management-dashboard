// src/components/UserFormModal.jsx
import { useState, useEffect } from "react";
import "../styles/UserFormModal.css";
import { ClipLoader } from "react-spinners";

export default function UserFormModal({ user, onClose, onSave }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      const parts = (user.name || "").split(" ");
      setFirstName(parts[0] || "");
      setLastName(parts.slice(1).join(" ") || "");
      setEmail(user.email || "");
      setDepartment(user.company?.name || "");
    } else {
      setFirstName("");
      setLastName("");
      setEmail("");
      setDepartment("");
    }
    setErrors({});
  }, [user]);

  function validate() {
    const errs = {};
    if (!firstName.trim()) errs.firstName = "First name is required";
    if (!lastName.trim()) errs.lastName = "Last name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Email is invalid";
    if (!department.trim()) errs.department = "Department is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        name: `${firstName.trim()}${
          lastName.trim() ? " " + lastName.trim() : " -"
        }`,
        email: email.trim(),
        company: { name: department.trim() ? department.trim() : "-" },
      };
      await onSave(payload);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{user ? `Edit User (ID ${user.id})` : "Add User"}</h3>
        <form onSubmit={handleSubmit} className="form">
          <label>
            First name
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            {errors.firstName && (
              <div className="field-error">*{errors.firstName}</div>
            )}
          </label>
          <label>
            Last name
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            {errors.lastName && (
              <div className="field-error">*{errors.lastName}</div>
            )}
          </label>
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
            {errors.email && <div className="field-error">*{errors.email}</div>}
          </label>
          <label>
            Department
            <input
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />
            {errors.department && (
              <div className="field-error">*{errors.department}</div>
            )}
          </label>

          <div className="modal-actions">
            <button
              type="button"
              className="btn cancel"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>
            <button type="submit" className="btn primary" disabled={saving}>
              {saving ? (
                <ClipLoader color="#fff" size={16} />
              ) : user ? (
                "Save"
              ) : (
                "Add"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
