import React, { useEffect, useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import API from "../api";
import TopBar from "../components/TopBar";

export default function Expenses() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category_id: "",
    date: "",
    note: "",
  });

  const load = () => {
    API.get("/transactions").then((r) =>
      setTransactions(r.data.filter((t) => t.type === "expense")),
    );
    API.get("/categories").then((r) =>
      setCategories(r.data.filter((c) => c.type === "expense")),
    );
  };
  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing)
      await API.put(`/transactions/${editing}`, { ...form, type: "expense" });
    else await API.post("/transactions", { ...form, type: "expense" });
    setShowModal(false);
    setEditing(null);
    setForm({ title: "", amount: "", category_id: "", date: "", note: "" });
    load();
  };

  const handleEdit = (t) => {
    setEditing(t.id);
    setForm({
      title: t.title,
      amount: t.amount,
      category_id: t.category_id || "",
      date: t.date?.split("T")[0],
      note: t.note || "",
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete?")) {
      await API.delete(`/transactions/${id}`);
      load();
    }
  };
  const filtered = transactions.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) &&
      (filterCat === "" || t.category_id == filterCat),
  );
  const total = transactions.reduce((s, t) => s + parseFloat(t.amount), 0);

  return (
    <div>
      <TopBar title="Expenses" subtitle="Track your spending">
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditing(null);
            setForm({
              title: "",
              amount: "",
              category_id: "",
              date: "",
              note: "",
            });
            setShowModal(true);
          }}
        >
          <FiPlus /> Add Expense
        </button>
      </TopBar>
      <div
        className="stats-row"
        style={{ gridTemplateColumns: "repeat(3,1fr)" }}
      >
        <div className="stat-card">
          <p className="stat-label">Total Expenses</p>
          <p className="stat-value" style={{ color: "var(--expense)" }}>
            Rs {total.toFixed(2)}
          </p>
        </div>
        <div className="stat-card">
          <p className="stat-label">This Month</p>
          <p className="stat-value" style={{ color: "var(--expense)" }}>
            {
              transactions.filter((t) =>
                t.date?.startsWith(new Date().toISOString().slice(0, 7)),
              ).length
            }{" "}
            entries
          </p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Categories</p>
          <p className="stat-value">{categories.length}</p>
        </div>
      </div>
      <div className="card">
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "18px",
            flexWrap: "wrap",
          }}
        >
          <div className="search-bar" style={{ flex: 1, minWidth: "200px" }}>
            <FiSearch style={{ color: "var(--text-muted)" }} />
            <input
              placeholder="Search expenses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="form-control"
            style={{ width: "auto" }}
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💸</div>
            <p>No expenses found</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Note</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                    {t.date?.split("T")[0]}
                  </td>
                  <td style={{ fontWeight: "600" }}>{t.title}</td>
                  <td>
                    <span className="badge badge-expense">
                      {t.category_name || "-"}
                    </span>
                  </td>
                  <td style={{ fontWeight: "700", color: "var(--expense)" }}>
                    -RM {parseFloat(t.amount).toFixed(2)}
                  </td>
                  <td style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                    {t.note || "-"}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button
                        className="btn btn-edit btn-sm"
                        onClick={() => handleEdit(t)}
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(t.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">
                {editing ? "Edit Expense" : "Add Expense"}
              </span>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Description</label>
                  <input
                    className="form-control"
                    placeholder="e.g. Grocery Shopping"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Amount (RM)</label>
                  <input
                    className="form-control"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={form.amount}
                    onChange={(e) =>
                      setForm({ ...form, amount: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    className="form-control"
                    value={form.category_id}
                    onChange={(e) =>
                      setForm({ ...form, category_id: e.target.value })
                    }
                  >
                    <option value="">No Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input
                    className="form-control"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Note (optional)</label>
                <input
                  className="form-control"
                  placeholder="Any note..."
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editing ? "Update" : "Add Expense"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
