const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET /api/notes
router.get('/', auth, async (req, res) => {
  try {
    const [notes] = await db.query(
      'SELECT * FROM notes WHERE admin_id = ? ORDER BY note_date DESC',
      [req.admin.id]
    );
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// POST /api/notes
router.post('/', auth, async (req, res) => {
  const { vendor_id, content, note_date } = req.body;
  if (!vendor_id || !content || !note_date)
    return res.status(400).json({ message: 'All fields are required.' });

  try {
    const [vendor] = await db.query('SELECT name FROM vendors WHERE id = ? AND admin_id = ?', [vendor_id, req.admin.id]);
    if (vendor.length === 0) return res.status(404).json({ message: 'Vendor not found.' });

    await db.query(
      'INSERT INTO notes (vendor_id, vendor_name, content, note_date, admin_id) VALUES (?, ?, ?, ?, ?)',
      [vendor_id, vendor[0].name, content, note_date, req.admin.id]
    );
    res.status(201).json({ message: 'Note added.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// DELETE /api/notes/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM notes WHERE id = ? AND admin_id = ?', [req.params.id, req.admin.id]);
    res.json({ message: 'Note deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

module.exports = router;
