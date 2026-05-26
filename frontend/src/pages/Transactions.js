import React, { useEffect, useState } from 'react';
import { FiSearch, FiTrash2 } from 'react-icons/fi';
import API from '../api';
import TopBar from '../components/TopBar';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');

  const load = () => API.get('/transactions').then(r => setTransactions(r.data));
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => { if (window.confirm('Delete?')) { await API.delete(`/transactions/${id}`); load(); } };
  const filtered = transactions.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) && (filter === '' || t.type === filter));

  return (
    <div>
      <TopBar title="All Transactions" subtitle="View and manage all your transactions" />
      <div className="card">
        <div style={{ display: 'flex', gap: '12px', marginBottom: '18px', flexWrap: 'wrap' }}>
          <div className="search-bar" style={{ flex: 1, minWidth: '200px' }}>
            <FiSearch style={{ color: 'var(--text-muted)' }} />
            <input placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="form-control" style={{ width: 'auto' }} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        {filtered.length === 0
          ? <div className="empty-state"><div className="empty-icon">💳</div><p>No transactions found</p></div>
          : <table className="table">
            <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th>Type</th><th>Note</th><th>Action</th></tr></thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{t.date?.split('T')[0]}</td>
                  <td style={{ fontWeight: '600' }}>{t.title}</td>
                  <td><span className={`badge badge-${t.type === 'income' ? 'income' : 'expense'}`}>{t.category_name || '-'}</span></td>
                  <td style={{ fontWeight: '700', color: t.type === 'income' ? 'var(--income)' : 'var(--expense)' }}>{t.type === 'income' ? '+' : '-'}RM {parseFloat(t.amount).toFixed(2)}</td>
                  <td><span className={`badge badge-${t.type === 'income' ? 'income' : 'expense'}`}>{t.type}</span></td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{t.note || '-'}</td>
                  <td><button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.id)}><FiTrash2 /></button></td>
                </tr>
              ))}
            </tbody>
          </table>}
      </div>
    </div>
  );
}
