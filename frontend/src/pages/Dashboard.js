import React, { useEffect, useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import {
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
  FiSave,
} from "react-icons/fi";
import API from "../api";
import TopBar from "../components/TopBar";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

export default function Dashboard() {
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [monthly, setMonthly] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    API.get("/reports/summary").then((r) => setSummary(r.data));
    API.get("/reports/monthly").then((r) => setMonthly(r.data));
    API.get("/transactions").then((r) => setTransactions(r.data.slice(0, 6)));
  }, []);

  const months = [...new Set(monthly.map((r) => r.month))];
  const barData = {
    labels: months,
    datasets: [
      {
        label: "Income",
        data: months.map(
          (m) =>
            monthly.find((r) => r.month === m && r.type === "income")?.total ||
            0,
        ),
        backgroundColor: "#00C853",
        borderRadius: 6,
      },
      {
        label: "Expense",
        data: months.map(
          (m) =>
            monthly.find((r) => r.month === m && r.type === "expense")?.total ||
            0,
        ),
        backgroundColor: "#FF4757",
        borderRadius: 6,
      },
    ],
  };

  const catMap = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      const cat = t.category_name || "Other";
      catMap[cat] = (catMap[cat] || 0) + parseFloat(t.amount);
    });
  const catLabels = Object.keys(catMap);
  const catColors = [
    "#00C853",
    "#3B82F6",
    "#F59E0B",
    "#FF4757",
    "#8B5CF6",
    "#EC4899",
  ];
  const donutData = {
    labels: catLabels.length ? catLabels : ["No data"],
    datasets: [
      {
        data: catLabels.length ? Object.values(catMap) : [1],
        backgroundColor: catLabels.length
          ? catColors.slice(0, catLabels.length)
          : ["#E5E7EB"],
        borderWidth: 0,
      },
    ],
  };

  const stats = [
    {
      label: "Total Income",
      value: summary.income,
      change: "+12.5%",
      up: true,
      icon: <FiTrendingUp />,
      color: "#00C853",
      bg: "#E8FFF1",
    },
    {
      label: "Total Expenses",
      value: summary.expense,
      change: "-8.3%",
      up: false,
      icon: <FiTrendingDown />,
      color: "#FF4757",
      bg: "#FFF0F1",
    },
    {
      label: "Total Savings",
      value: Math.max(0, summary.income - summary.expense),
      change: "+15.3%",
      up: true,
      icon: <FiSave />,
      color: "#3B82F6",
      bg: "#EFF6FF",
    },
    {
      label: "Remaining Balance",
      value: summary.balance,
      change: "+10.1%",
      up: true,
      icon: <FiDollarSign />,
      color: "#8B5CF6",
      bg: "#F5F3FF",
    },
  ];

  return (
    <div>
      <TopBar
        title="Dashboard"
        subtitle={new Date().toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })}
      />
      <div className="stats-row">
        {stats.map((st) => (
          <div key={st.label} className="stat-card">
            <p className="stat-label">{st.label}</p>
            <p className="stat-value" style={{ color: st.color }}>
              RM {parseFloat(st.value || 0).toFixed(2)}
            </p>
            <span className={`stat-change ${st.up ? "up" : "down"}`}>
              {st.change} from last month
            </span>
            <div
              className="stat-icon"
              style={{ background: st.bg, color: st.color }}
            >
              {st.icon}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.5fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div className="card">
          <h3
            style={{
              fontSize: "15px",
              fontWeight: "700",
              marginBottom: "16px",
            }}
          >
            Expense by Category
          </h3>
          <Doughnut
            data={donutData}
            options={{
              cutout: "72%",
              plugins: {
                legend: {
                  position: "right",
                  labels: { boxWidth: 10, font: { size: 12 } },
                },
              },
            }}
          />
        </div>
        <div className="card">
          <h3
            style={{
              fontSize: "15px",
              fontWeight: "700",
              marginBottom: "16px",
            }}
          >
            Monthly Spending Overview
          </h3>
          {months.length > 0 ? (
            <Bar
              data={barData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: "top",
                    labels: { boxWidth: 10, font: { size: 12 } },
                  },
                },
                scales: {
                  x: { grid: { display: false } },
                  y: { grid: { color: "#F3F4F6" } },
                },
              }}
            />
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📊</div>
              <p>Add transactions to see your monthly overview</p>
            </div>
          )}
        </div>
      </div>
      <div className="card">
        <h3
          style={{ fontSize: "15px", fontWeight: "700", marginBottom: "16px" }}
        >
          Recent Transactions
        </h3>
        {transactions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💸</div>
            <p>No transactions yet</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                    {t.date?.split("T")[0]}
                  </td>
                  <td style={{ fontWeight: "600" }}>{t.title}</td>
                  <td>
                    <span
                      className={`badge badge-${t.type === "income" ? "savings" : "expense"}`}
                    >
                      {t.category_name || "Uncategorized"}
                    </span>
                  </td>
                  <td
                    style={{
                      fontWeight: "700",
                      color:
                        t.type === "income"
                          ? "var(--income)"
                          : "var(--expense)",
                    }}
                  >
                    {t.type === "income" ? "+" : "-"} RM{" "}
                    {parseFloat(t.amount).toFixed(2)}
                  </td>
                  <td>
                    <span
                      className={`badge badge-${t.type === "income" ? "income" : "expense"}`}
                    >
                      {t.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
