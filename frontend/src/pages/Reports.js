import React, { useEffect, useState } from 'react';
import { Pie, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import { FiDownload } from 'react-icons/fi';
import API from '../api';
import TopBar from '../components/TopBar';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Reports() {
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [monthly, setMonthly] = useState([]);
  const [month, setMonth] = useState('');

  useEffect(() => {
    const q = month ? `?month=${month}` : '';
    API.get(`/reports/summary${q}`).then(r => setSummary(r.data));
    API.get('/reports/monthly').then(r => setMonthly(r.data));
  }, [month]);

  const months = [...new Set(monthly.map(r => r.month))];
  const barData = {
    labels: months,
    datasets: [
      { label: 'Income', data: months.map(m => monthly.find(r => r.month === m && r.type === 'income')?.total || 0), backgroundColor: '#00C853', borderRadius: 6 },
      { label: 'Expense', data: months.map(m => monthly.find(r => r.month === m && r.type === 'expense')?.total || 0), backgroundColor: '#FF4757', borderRadius: 6 },
    ],
  };

  const pieData = {
    labels: ['Income', 'Expenses'],
    datasets: [{ data: [summary.income || 1, summary.expense || 1], backgroundColor: ['#00C853', '#FF4757'], borderWidth: 0 }],
  };

  const savings = Math.max(0, summary.income - summary.expense);
  const savingsRate = summary.income > 0 ? ((savings / summary.income) * 100).toFixed(1) : 0;

  return (
    <div>
      <TopBar title="Reports & Analytics" subtitle="Understand your financial patterns">
        <select className="form-control" style={{ width: 'auto' }} value={month} onChange={e => setMonth(e.target.value)}>
          <option value="">All Time</option>
          {months.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <button className="btn btn-outline"><FiDownload /> Export</button>
      </TopBar>
      <div className="stats-row">
        {[['Total Income', summary.income, 'var(--income)', null], ['Total Expenses', summary.expense, 'var(--expense)', null], ['Total Savings', savings, 'var(--savings)', null], ['Savings Rate', null, 'var(--warning)', `${savingsRate}%`]].map(([label, val, color, custom]) => (
          <div key={label} className="stat-card"><p className="stat-label">{label}</p><p className="stat-value" style={{ color }}>{custom || `RM ${parseFloat(val || 0).toFixed(2)}`}</p></div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '20px' }}>
        <div className="card"><h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '16px' }}>Income vs Expenses</h3><Pie data={pieData} options={{ plugins: { legend: { position: 'bottom' } } }} /></div>
        <div className="card">
          <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '16px' }}>Monthly Trend</h3>
          {months.length > 0
            ? <Bar data={barData} options={{ responsive: true, plugins: { legend: { position: 'top' } }, scales: { x: { grid: { display: false } }, y: { grid: { color: '#F3F4F6' } } } }} />
            : <div className="empty-state"><div className="empty-icon">📊</div><p>No data yet</p></div>}
        </div>
      </div>
    </div>
  );
}
