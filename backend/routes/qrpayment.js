const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const db = require('../config/db');
const auth = require('../middleware/auth');

router.get('/generate', auth, async (req, res) => {
  const adminId = req.admin.id;
  try {
    const [admins] = await db.query('SELECT name, market_name FROM admins WHERE id = ?', [adminId]);
    if (admins.length === 0) return res.status(404).json({ message: 'Admin not found.' });
    const paymentUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/pay/${adminId}`;
    const qrDataUrl = await QRCode.toDataURL(paymentUrl, {
      width: 300, margin: 2,
      color: { dark: '#1E3A8A', light: '#FFFFFF' },
    });
    res.json({ qr: qrDataUrl, url: paymentUrl, market_name: admins[0].market_name, admin_name: admins[0].name });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

router.get('/vendors/:adminId', async (req, res) => {
  try {
    const [vendors] = await db.query(
      'SELECT id, name, phone, vendor_type, payment_status FROM vendors WHERE admin_id = ? ORDER BY name',
      [req.params.adminId]
    );
    const [admins] = await db.query('SELECT market_name FROM admins WHERE id = ?', [req.params.adminId]);
    if (admins.length === 0) return res.status(404).json({ message: 'Market not found.' });
    res.json({ vendors, market_name: admins[0].market_name });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

router.post('/pay', async (req, res) => {
  const { vendor_id, admin_id, amount, payment_type, phone_number } = req.body;
  if (!vendor_id || !admin_id || !amount || !payment_type || !phone_number)
    return res.status(400).json({ message: 'All fields are required.' });
  try {
    const [vendor] = await db.query('SELECT name FROM vendors WHERE id = ? AND admin_id = ?', [vendor_id, admin_id]);
    if (vendor.length === 0) return res.status(404).json({ message: 'Vendor not found.' });
    await new Promise(resolve => setTimeout(resolve, 3000));
    const today = new Date().toISOString().split('T')[0];
    const transactionId = 'MOMO-' + Date.now();
    await db.query(
      'INSERT INTO payments (vendor_id, vendor_name, amount, payment_type, payment_date, admin_id) VALUES (?, ?, ?, ?, ?, ?)',
      [vendor_id, vendor[0].name, amount, payment_type, today, admin_id]
    );
    await db.query("UPDATE vendors SET payment_status = 'paid' WHERE id = ? AND admin_id = ?", [vendor_id, admin_id]);
    res.json({ success: true, transaction_id: transactionId, vendor_name: vendor[0].name, amount, payment_type, message: 'Payment successful!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

module.exports = router;