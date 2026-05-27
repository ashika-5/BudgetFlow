import React, { useEffect, useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import API from "../api";
import TopBar from "../components/TopBar";

export default function BudgetPlanner() {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ category_id: "", amount: "", month: "" });

  const load = () => {
    API.get("/budgets").then((r) => setBudgets(r.data));
    API.get("/categories").then((r) => setCategories(r.data));
    API.get("/transactions").then((r) => setTransactions(r.data));
  };
  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/budgets", form);
    setShowModal(false);
    setForm({ category_id: "", amount: "", month: "" });
    load();
  };
  const handleDelete = async (id) => {
    if (window.confirm("Delete?")) {
      await API.delete(`/budgets/${id}`);
      load();
    }
  };
  const getSpent = (b) =>
    transactions
      .filter(
        (t) =>
          t.type === "expense" &&
          t.category_id == b.category_id &&
          t.date?.startsWith(b.month),
      )
      .reduce((s, t) => s + parseFloat(t.amount), 0);

  return (
    <div>
      <TopBar
        title="Budget Planner"
        subtitle="Set and manage your monthly budgets"
      >
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> Set Budget
        </button>
      </TopBar>
      <div className="card">
        {budgets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>No budgets set. Click "Set Budget" to get started!</p>
          </div>
        ) : (
          budgets.map((b) => {
            const spent = getSpent(b);
            const pct = Math.min(
              100,
              Math.round((spent / parseFloat(b.amount)) * 100),
            );
            const over = spent > parseFloat(b.amount);
            return (
              <div
                key={b.id}
                style={{
                  padding: "18px",
                  borderRadius: "10px",
                  background: "var(--bg)",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "10px",
                  }}
                >
                  <div>
                    <p style={{ fontWeight: "700", fontSize: "15px" }}>
                      {b.category_name || "All Categories"}
                    </p>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "var(--text-muted)",
                        marginTop: "2px",
                      }}
                    >
                      {b.month}
                    </p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p
                      style={{
                        fontWeight: "700",
                        color: over ? "var(--expense)" : "var(--text)",
                      }}
                    >
                      RM {spent.toFixed(2)} / RM{" "}
                      {parseFloat(b.amount).toFixed(2)}
                    </p>
                    <p
                      style={{
                        fontSize: "12px",
                        color: over ? "var(--expense)" : "var(--income)",
                        fontWeight: "600",
                      }}
                    >
                      {over
                        ? "⚠️ Over budget!"
                        : `RM ${(parseFloat(b.amount) - spent).toFixed(2)} left`}
                    </p>
                  </div>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(b.id)}
                  >
                    <FiTrash2 />
                  </button>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${pct}%`,
                      background: over
                        ? "var(--expense)"
                        : pct > 80
                          ? "var(--warning)"
                          : "var(--primary)",
                    }}
                  />
                </div>
                <p
                  style={{
                    fontSize: "12px",
                    color: "var(--text-muted)",
                    marginTop: "6px",
                  }}
                >
                  {pct}% used
                </p>
              </div>
            );
          })
        )}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Set Budget</span>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group" style={{ marginBottom: "14px" }}>
                <label>Category</label>
                <select
                  className="form-control"
                  value={form.category_id}
                  onChange={(e) =>
                    setForm({ ...form, category_id: e.target.value })
                  }
                >
                  <option value="">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.type})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: "14px" }}>
                <label>Budget Amount (RM)</label>
                <input
                  className="form-control"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Month</label>
                <input
                  className="form-control"
                  type="month"
                  value={form.month}
                  onChange={(e) => setForm({ ...form, month: e.target.value })}
                  required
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
                  Set Budget
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
// This file is part of SmartBudget. it is for planning the budget
aca aljd;lac ajl; d; a
