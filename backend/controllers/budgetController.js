const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query(
    'SELECT b.*, c.name as category_name FROM budgets b LEFT JOIN categories c ON b.category_id = c.id WHERE b.user_id = ?',
    [req.user.id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json(results);
    }
  );
};

exports.create = (req, res) => {
  const { category_id, amount, month } = req.body;
  if (!amount || !month)
    return res.status(400).json({ message: 'Amount and month are required' });

  db.query(
    'INSERT INTO budgets (user_id, category_id, amount, month) VALUES (?, ?, ?, ?)',
    [req.user.id, category_id || null, amount, month],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.status(201).json({ message: 'Budget set', id: result.insertId });
    }
  );
};

exports.remove = (req, res) => {
  db.query(
    'DELETE FROM budgets WHERE id=? AND user_id=?',
    [req.params.id, req.user.id],
    (err) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json({ message: 'Budget deleted' });
    }
  );
};
