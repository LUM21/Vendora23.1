const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET /api/payments
router.get('/', auth, async (req, res) => {
  try {
    const [payments] = await db.query(
      'SELECT * FROM payments WHERE admin_id = ? ORDER BY payment_date DESC',
      [req.admin.id]
    );
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// POST /api/payments
router.post('/', auth, async (req, res) => {
  const { vendor_id, amount, payment_type, payment_date } = req.body;
  if (!vendor_id || !amount || !payment_type || !payment_date)
    return res.status(400).json({ message: 'All fields are required.' });

  try {
    const [vendor] = await db.query('SELECT name FROM vendors WHERE id = ? AND admin_id = ?', [vendor_id, req.admin.id]);
    if (vendor.length === 0) return res.status(404).json({ message: 'Vendor not found.' });

    await db.query(
      'INSERT INTO payments (vendor_id, vendor_name, amount, payment_type, payment_date, admin_id) VALUES (?, ?, ?, ?, ?, ?)',
      [vendor_id, vendor[0].name, amount, payment_type, payment_date, req.admin.id]
    );

    // Auto-update vendor payment status to paid
    await db.query("UPDATE vendors SET payment_status = 'paid' WHERE id = ? AND admin_id = ?", [vendor_id, req.admin.id]);

    res.status(201).json({ message: 'Payment recorded.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// DELETE /api/payments/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM payments WHERE id = ? AND admin_id = ?', [req.params.id, req.admin.id]);
    res.json({ message: 'Payment deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

module.exports = router;
