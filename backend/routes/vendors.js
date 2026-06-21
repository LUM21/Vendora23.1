const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET /api/vendors
router.get('/', auth, async (req, res) => {
  try {
    const [vendors] = await db.query(
      `SELECT v.*, s.stall_number FROM vendors v
       LEFT JOIN stalls s ON v.stall_id = s.id
       WHERE v.admin_id = ? ORDER BY v.created_at DESC`,
      [req.admin.id]
    );
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// GET /api/vendors/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT v.*, s.stall_number FROM vendors v
       LEFT JOIN stalls s ON v.stall_id = s.id
       WHERE v.id = ? AND v.admin_id = ?`,
      [req.params.id, req.admin.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Vendor not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// POST /api/vendors
router.post('/', auth, async (req, res) => {
  const { name, phone, age, product_sold, vendor_type, stall_id, location_description } = req.body;
  if (!name || !vendor_type) return res.status(400).json({ message: 'Name and vendor type are required.' });

  try {
    const [result] = await db.query(
      `INSERT INTO vendors (name, phone, age, product_sold, vendor_type, stall_id, location_description, admin_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, phone, age, product_sold, vendor_type, stall_id || null, location_description, req.admin.id]
    );

    // Mark stall as occupied if assigned
    if (stall_id) {
      await db.query("UPDATE stalls SET status = 'occupied' WHERE id = ? AND admin_id = ?", [stall_id, req.admin.id]);
    }

    res.status(201).json({ message: 'Vendor added.', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// PUT /api/vendors/:id
router.put('/:id', auth, async (req, res) => {
  const { name, phone, age, product_sold, vendor_type, stall_id, location_description, payment_status } = req.body;

  try {
    // Get old stall_id to free it if changed
    const [old] = await db.query('SELECT stall_id FROM vendors WHERE id = ? AND admin_id = ?', [req.params.id, req.admin.id]);
    if (old.length === 0) return res.status(404).json({ message: 'Vendor not found.' });

    const oldStallId = old[0].stall_id;

    await db.query(
      `UPDATE vendors SET name=?, phone=?, age=?, product_sold=?, vendor_type=?,
       stall_id=?, location_description=?, payment_status=?
       WHERE id = ? AND admin_id = ?`,
      [name, phone, age, product_sold, vendor_type, stall_id || null, location_description, payment_status, req.params.id, req.admin.id]
    );

    // Free old stall if stall changed
    if (oldStallId && oldStallId !== stall_id) {
      await db.query("UPDATE stalls SET status = 'available' WHERE id = ?", [oldStallId]);
    }
    // Occupy new stall
    if (stall_id) {
      await db.query("UPDATE stalls SET status = 'occupied' WHERE id = ? AND admin_id = ?", [stall_id, req.admin.id]);
    }

    res.json({ message: 'Vendor updated.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// DELETE /api/vendors/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const [old] = await db.query('SELECT stall_id FROM vendors WHERE id = ? AND admin_id = ?', [req.params.id, req.admin.id]);
    if (old.length === 0) return res.status(404).json({ message: 'Vendor not found.' });

    const oldStallId = old[0].stall_id;
    await db.query('DELETE FROM vendors WHERE id = ? AND admin_id = ?', [req.params.id, req.admin.id]);

    if (oldStallId) {
      await db.query("UPDATE stalls SET status = 'available' WHERE id = ?", [oldStallId]);
    }

    res.json({ message: 'Vendor deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

module.exports = router;
