const db = require('../config/db');

exports.getSummary = (req, res) => {
  const { month } = req.query;
  const query = month
    ? 'SELECT type, SUM(amount) as total FROM transactions WHERE user_id = ? AND DATE_FORMAT(date, "%Y-%m") = ? GROUP BY type'
    : 'SELECT type, SUM(amount) as total FROM transactions WHERE user_id = ? GROUP BY type';
  const params = month ? [req.user.id, month] : [req.user.id];

  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    const summary = { income: 0, expense: 0, balance: 0 };
    results.forEach(row => { summary[row.type] = parseFloat(row.total); });
    summary.balance = summary.income - summary.expense;
    res.json(summary);
  });
};

exports.getMonthly = (req, res) => {
  db.query(
    'SELECT DATE_FORMAT(date, "%Y-%m") as month, type, SUM(amount) as total FROM transactions WHERE user_id = ? GROUP BY month, type ORDER BY month ASC',
    [req.user.id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json(results);
    }
  );
};
