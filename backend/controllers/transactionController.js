const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query(
    'SELECT t.*, c.name as category_name FROM transactions t LEFT JOIN categories c ON t.category_id = c.id WHERE t.user_id = ? ORDER BY t.date DESC',
    [req.user.id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json(results);
    }
  );
};

exports.create = (req, res) => {
  const { title, amount, type, category_id, date, note } = req.body;
  if (!title || !amount || !type || !date)
    return res.status(400).json({ message: 'All fields are required' });

  db.query(
    'INSERT INTO transactions (user_id, category_id, title, amount, type, date, note) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [req.user.id, category_id || null, title, amount, type, date, note || null],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.status(201).json({ message: 'Transaction added', id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { title, amount, type, category_id, date, note } = req.body;
  db.query(
    'UPDATE transactions SET title=?, amount=?, type=?, category_id=?, date=?, note=? WHERE id=? AND user_id=?',
    [title, amount, type, category_id || null, date, note || null, req.params.id, req.user.id],
    (err) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json({ message: 'Transaction updated' });
    }
  );
};

exports.remove = (req, res) => {
  db.query(
    'DELETE FROM transactions WHERE id=? AND user_id=?',
    [req.params.id, req.user.id],
    (err) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json({ message: 'Transaction deleted' });
    }
  );
};
