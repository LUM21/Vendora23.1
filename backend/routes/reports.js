const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET /api/reports?type=daily|weekly|monthly
router.get('/', auth, async (req, res) => {
  const { type = 'monthly' } = req.query;
  const adminId = req.admin.id;

  let dateFilter;
  if (type === 'daily') dateFilter = 'DATE(payment_date) = CURDATE()';
  else if (type === 'weekly') dateFilter = 'YEARWEEK(payment_date, 1) = YEARWEEK(CURDATE(), 1)';
  else dateFilter = 'YEAR(payment_date) = YEAR(CURDATE()) AND MONTH(payment_date) = MONTH(CURDATE())';

  try {
    const [[{ total_revenue }]] = await db.query(
      `SELECT COALESCE(SUM(amount), 0) as total_revenue FROM payments WHERE admin_id = ? AND ${dateFilter}`,
      [adminId]
    );

    const [payments] = await db.query(
      `SELECT * FROM payments WHERE admin_id = ? AND ${dateFilter} ORDER BY payment_date DESC`,
      [adminId]
    );

    const [[{ paid_vendors }]] = await db.query(
      "SELECT COUNT(*) as paid_vendors FROM vendors WHERE admin_id = ? AND payment_status = 'paid'",
      [adminId]
    );
    const [[{ unpaid_vendors }]] = await db.query(
      "SELECT COUNT(*) as unpaid_vendors FROM vendors WHERE admin_id = ? AND payment_status = 'unpaid'",
      [adminId]
    );
    const [[{ total_stalls }]] = await db.query(
      'SELECT COUNT(*) as total_stalls FROM stalls WHERE admin_id = ?', [adminId]
    );
    const [[{ occupied_stalls }]] = await db.query(
      "SELECT COUNT(*) as occupied_stalls FROM stalls WHERE admin_id = ? AND status = 'occupied'", [adminId]
    );

    res.json({
      type,
      total_revenue,
      paid_vendors,
      unpaid_vendors,
      total_stalls,
      occupied_stalls,
      available_stalls: total_stalls - occupied_stalls,
      payments,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

module.exports = router;
