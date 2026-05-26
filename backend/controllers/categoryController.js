const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM categories WHERE user_id = ?', [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { name, type } = req.body;
  if (!name || !type)
    return res.status(400).json({ message: 'Name and type are required' });

  db.query(
    'INSERT INTO categories (user_id, name, type) VALUES (?, ?, ?)',
    [req.user.id, name, type],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.status(201).json({ message: 'Category created', id: result.insertId });
    }
  );
};

exports.remove = (req, res) => {
  db.query(
    'DELETE FROM categories WHERE id=? AND user_id=?',
    [req.params.id, req.user.id],
    (err) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json({ message: 'Category deleted' });
    }
  );
};
