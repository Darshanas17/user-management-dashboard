import { Pencil, Trash } from "lucide-react";

import "../styles/UserTable.css";

export default function UserTable({ users, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                No users found.
              </td>
            </tr>
          ) : (
            users.map((u) => {
              const parts = (u.name || "").split(" ");
              const first = parts[0] || "";
              const last = parts.slice(1).join(" ") || "";
              return (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{first}</td>
                  <td>{last}</td>
                  <td>{u.email}</td>
                  <td>{u.company?.name || ""}</td>
                  <td className="actions-cell">
                    <button className="btn-edit" onClick={() => onEdit(u)}>
                      <Pencil />
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => onDelete(u.id)}
                    >
                      <Trash />
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
