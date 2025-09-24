import React, { useEffect, useMemo, useState } from "react";
import { ClipLoader } from "react-spinners";
import {
  getUsers,
  addUser as apiAddUser,
  updateUser as apiUpdateUser,
  deleteUser as apiDeleteUser,
} from "../api/usersApi";

import TopBar from "../components/TopBar";
import UserTable from "../components/UserTable";
import Pagination from "../components/Pagination";
import UserFormModal from "../components/UserFormModal";
import FilterModal from "../components/FilterModal";

import "../styles/UserManagementApp.css";
import "../styles/UserTable.css";
import "../styles/Pagination.css";
import "../styles/UserFormModal.css";
import "../styles/FilterModal.css";

export default function UserManagementApp() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [filterOpen, setFilterOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    setLoading(true);
    setApiError(null);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setApiError(err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  }

  function showNotice(msg, timeout = 3000) {
    setNotification(msg);
    setTimeout(() => setNotification(null), timeout);
  }

  const processed = useMemo(() => {
    let list = [...users];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((u) =>
        [String(u.id), u.name, u.email, u.company?.name || ""]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }

    // filters
    const { firstName, lastName, email, department } = filters;
    if (firstName.trim()) {
      list = list.filter((u) =>
        (u.name || "")
          .split(" ")[0]
          ?.toLowerCase()
          .includes(firstName.toLowerCase())
      );
    }
    if (lastName.trim()) {
      list = list.filter((u) =>
        (u.name || "")
          .split(" ")
          .slice(1)
          .join(" ")
          .toLowerCase()
          .includes(lastName.toLowerCase())
      );
    }
    if (email.trim()) {
      list = list.filter((u) =>
        (u.email || "").toLowerCase().includes(email.toLowerCase())
      );
    }
    if (department.trim()) {
      list = list.filter((u) =>
        (u.company?.name || "").toLowerCase().includes(department.toLowerCase())
      );
    }

    // pagination
    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, pages);
    const start = (safePage - 1) * limit;
    const items = list.slice(start, start + limit);

    return { total, pages, page: safePage, items };
  }, [users, search, filters, page, limit]);

  // Add 
  async function handleAdd(payload) {
    setApiError(null);
    try {
      const result = await apiAddUser(payload);
      const newId = result.id || Math.max(0, ...users.map((u) => u.id)) + 1;
      const newUser = { id: newId, ...payload };
      setUsers((prev) => [...prev, newUser]);
      showNotice("User added");
    } catch (err) {
      setApiError(err.message || "Failed to add user");
      throw err;
    }
  }

  // Edit
  async function handleUpdate(id, payload) {
    setApiError(null);
    try {
      await apiUpdateUser(id, payload);
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, ...payload } : u))
      );
      showNotice("User updated");
    } catch (err) {
      setApiError(err.message || "Failed to update user");
      throw err;
    }
  }

  // Delete
  async function handleDelete(id) {
    if (!window.confirm("Delete this user?")) return;
    setApiError(null);
    const prev = users;
    setUsers((p) => p.filter((u) => u.id !== id));
    try {
      await apiDeleteUser(id);
      showNotice("User deleted");
    } catch (err) {
      setApiError(err.message || "Failed to delete user");
      setUsers(prev); 
    }
  }

  async function handleFormSave(payload) {
    if (editingUser) {
      await handleUpdate(editingUser.id, payload);
    } else {
      await handleAdd(payload);
    }
  }

  return (
    <div className="page-root">
      <TopBar />
      <main className="main-container">
        <div className="controls">
          <div className="left-controls">
            <button
              className="btn primary"
              onClick={() => {
                setEditingUser(null);
                setFormOpen(true);
              }}
            >
              Add User
            </button>
            <button className="btn" onClick={() => setFilterOpen(true)}>
              Filters
            </button>
            <input
              className="search-input"
              placeholder="Search by name, email, department..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="right-controls">
            {notification && <div className="notice">{notification}</div>}
          </div>
        </div>

        {apiError && (
          <div className="error-banner">{apiError}, Please try again!</div>
        )}

        {loading ? (
          <div className="loading">
            <ClipLoader color="#2563eb" />
          </div>
        ) : (
          <>
            <UserTable
              users={processed.items}
              onEdit={(u) => {
                setEditingUser(u);
                setFormOpen(true);
              }}
              onDelete={handleDelete}
            />

            <Pagination
              page={processed.page}
              totalPages={processed.pages}
              onPageChange={(p) => setPage(p)}
              limit={limit}
              setLimit={(n) => {
                setLimit(n);
                setPage(1);
              }}
            />
          </>
        )}
      </main>

      {formOpen && (
        <UserFormModal
          user={editingUser}
          onClose={() => setFormOpen(false)}
          onSave={async (payload) => {
            try {
              await handleFormSave(payload);
            } catch (err) {
              throw err;
            }
          }}
        />
      )}

      {filterOpen && (
        <FilterModal
          initial={filters}
          onApply={(f) => {
            setFilters(f);
            setPage(1);
          }}
          onClose={() => setFilterOpen(false)}
        />
      )}
    </div>
  );
}
