const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET /api/dashboard
router.get('/', auth, async (req, res) => {
  const adminId = req.admin.id;
  try {
    const [[{ total_vendors }]] = await db.query(
      'SELECT COUNT(*) as total_vendors FROM vendors WHERE admin_id = ?', [adminId]
    );
    const [[{ paid_vendors }]] = await db.query(
      "SELECT COUNT(*) as paid_vendors FROM vendors WHERE admin_id = ? AND payment_status = 'paid'", [adminId]
    );
    const [[{ unpaid_vendors }]] = await db.query(
      "SELECT COUNT(*) as unpaid_vendors FROM vendors WHERE admin_id = ? AND payment_status = 'unpaid'", [adminId]
    );
    const [[{ total_stalls }]] = await db.query(
      'SELECT COUNT(*) as total_stalls FROM stalls WHERE admin_id = ?', [adminId]
    );
    const [[{ occupied_stalls }]] = await db.query(
      "SELECT COUNT(*) as occupied_stalls FROM stalls WHERE admin_id = ? AND status = 'occupied'", [adminId]
    );
    const [[{ total_revenue }]] = await db.query(
      'SELECT COALESCE(SUM(amount), 0) as total_revenue FROM payments WHERE admin_id = ?', [adminId]
    );

    res.json({
      total_vendors,
      paid_vendors,
      unpaid_vendors,
      total_stalls,
      available_stalls: total_stalls - occupied_stalls,
      occupied_stalls,
      total_revenue,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

module.exports = router;
