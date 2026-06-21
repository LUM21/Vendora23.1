const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET /api/stalls
router.get('/', auth, async (req, res) => {
  try {
    const [stalls] = await db.query(
      `SELECT s.*, v.name as vendor_name FROM stalls s
       LEFT JOIN vendors v ON s.id = v.stall_id
       WHERE s.admin_id = ? ORDER BY s.stall_number`,
      [req.admin.id]
    );
    res.json(stalls);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// POST /api/stalls
router.post('/', auth, async (req, res) => {
  const { stall_number } = req.body;
  if (!stall_number) return res.status(400).json({ message: 'Stall number is required.' });

  try {
    const [result] = await db.query(
      'INSERT INTO stalls (stall_number, admin_id) VALUES (?, ?)',
      [stall_number, req.admin.id]
    );
    res.status(201).json({ message: 'Stall created.', id: result.insertId });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ message: 'Stall number already exists.' });
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// DELETE /api/stalls/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const [stall] = await db.query("SELECT * FROM stalls WHERE id = ? AND admin_id = ?", [req.params.id, req.admin.id]);
    if (stall.length === 0) return res.status(404).json({ message: 'Stall not found.' });
    if (stall[0].status === 'occupied') return res.status(400).json({ message: 'Cannot delete an occupied stall.' });

    await db.query('DELETE FROM stalls WHERE id = ? AND admin_id = ?', [req.params.id, req.admin.id]);
    res.json({ message: 'Stall deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

module.exports = router;
