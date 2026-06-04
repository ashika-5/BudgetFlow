import React, { useEffect, useState } from "react";
import { FiPlus, FiTrash2, FiTarget } from "react-icons/fi";
import API from "../api";
import TopBar from "../components/TopBar";

export default function SavingsTracker() {
  const [budgets, setBudgets] = useState([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ target: "", month: "" });

  const load = () => {
    API.get("/budgets").then((r) => setBudgets(r.data));
    API.get("/reports/summary").then((r) => setSummary(r.data));
  };
  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/budgets", {
      category_id: "",
      amount: form.target,
      month: form.month,
    });
    setShowModal(false);
    setForm({ target: "", month: "" });
    load();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete goal?")) {
      await API.delete(`/budgets/${id}`);
      load();
    }
  };
  const saved = Math.max(0, summary.income - summary.expense);
  const firstBudget = budgets[0];
  const pctMain = firstBudget
    ? Math.min(100, Math.round((saved / parseFloat(firstBudget.amount)) * 100))
    : 60;

  return (
    <div>
      <TopBar title="Savings Tracker" subtitle="Track your savings goals">
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> Add Savings
        </button>
      </TopBar>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.5fr",
          gap: "20px",
        }}
      >
        <div className="card" style={{ textAlign: "center" }}>
          <FiTarget
            style={{
              fontSize: "32px",
              color: "var(--primary)",
              marginBottom: "12px",
            }}
          />
          <p
            style={{
              fontSize: "14px",
              color: "var(--text-muted)",
              marginBottom: "4px",
            }}
          >
            My Savings Goal
          </p>
          <p
            style={{
              fontSize: "13px",
              color: "var(--text-muted)",
              marginBottom: "20px",
            }}
          >
            Goal: {firstBudget ? firstBudget.month : "Not set"}
          </p>
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
            Target Amount
          </p>
          <p
            style={{
              fontSize: "22px",
              fontWeight: "800",
              marginBottom: "12px",
            }}
          >
            RM{" "}
            {firstBudget ? parseFloat(firstBudget.amount).toFixed(2) : "0.00"}
          </p>
          <div
            style={{
              position: "relative",
              width: "140px",
              height: "140px",
              margin: "0 auto 16px",
            }}
          >
            <svg
              viewBox="0 0 36 36"
              style={{
                width: "140px",
                height: "140px",
                transform: "rotate(-90deg)",
              }}
            >
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="2.5"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#00C853"
                strokeWidth="2.5"
                strokeDasharray={`${pctMain}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: "800",
                  color: "var(--primary)",
                }}
              >
                {pctMain}%
              </span>
            </div>
          </div>
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
            Saved Amount
          </p>
          <p
            style={{ fontSize: "20px", fontWeight: "800", marginBottom: "8px" }}
          >
            RM {saved.toFixed(2)}
          </p>
          <p
            style={{
              fontSize: "13px",
              color: "var(--primary)",
              fontWeight: "600",
            }}
          >
            Keep going! 🎯
          </p>
        </div>
        <div className="card">
          <h3
            style={{
              fontSize: "15px",
              fontWeight: "700",
              marginBottom: "16px",
            }}
          >
            Savings History
          </h3>
          {budgets.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🎯</div>
              <p>No savings goals set yet</p>
            </div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Target Amount</th>
                  <th>Saved</th>
                  <th>Progress</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {budgets.map((b) => {
                  const pct = Math.min(
                    100,
                    Math.round((saved / parseFloat(b.amount)) * 100),
                  );
                  return (
                    <tr key={b.id}>
                      <td style={{ fontWeight: "600" }}>{b.month}</td>
                      <td>RM {parseFloat(b.amount).toFixed(2)}</td>
                      <td style={{ color: "var(--income)", fontWeight: "600" }}>
                        RM {Math.min(saved, parseFloat(b.amount)).toFixed(2)}
                      </td>
                      <td>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <div
                            className="progress-bar"
                            style={{ width: "80px" }}
                          >
                            <div
                              className="progress-fill"
                              style={{
                                width: `${pct}%`,
                                background:
                                  pct >= 100
                                    ? "var(--income)"
                                    : "var(--primary)",
                              }}
                            />
                          </div>
                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "var(--text-muted)",
                            }}
                          >
                            {pct}%
                          </span>
                        </div>
                      </td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(b.id)}
                        >
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Add Savings Goal</span>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group" style={{ marginBottom: "14px" }}>
                <label>Target Amount (RM)</label>
                <input
                  className="form-control"
                  type="number"
                  step="0.01"
                  placeholder="e.g. 1500.00"
                  value={form.target}
                  onChange={(e) => setForm({ ...form, target: e.target.value })}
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
                  Add Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
Dlanfa;
alnlfa;
f;
aljfaf;
laf;
g