import React, { useState, useEffect } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import Layout from '../components/Layout';
import api from '../utils/api';

const emptyForm = { vendor_id: '', amount: '', payment_type: 'Daily', payment_date: new Date().toISOString().split('T')[0] };

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchData = () => {
    Promise.all([api.get('/payments'), api.get('/vendors')])
      .then(([p, v]) => { setPayments(p.data); setVendors(v.data); setLoading(false); })
      .catch(() => setLoading(false));
  };
  useEffect(() => { fetchData(); }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/payments', form);
      toast.success('Payment recorded.');
      setModal(false); setForm(emptyForm); fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Error recording payment.'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this payment record?')) return;
    try { await api.delete(`/payments/${id}`); toast.success('Payment deleted.'); fetchData(); }
    catch (err) { toast.error('Error.'); }
  };

  const totalRevenue = payments.reduce((sum, p) => sum + Number(p.amount), 0);

  return (
    <Layout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Payments</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 2 }}>
            Total: XAF {totalRevenue.toLocaleString()}
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal(true)}><Plus size={16} /> Record Payment</button>
      </div>

      <div className="card">
        {loading ? <div className="loading">Loading...</div> : payments.length === 0 ? (
          <div className="empty-state"><p>No payments recorded yet.</p></div>
        ) : (
          <div className="table-container">
            <table>
              <thead><tr><th>Vendor</th><th>Amount (XAF)</th><th>Type</th><th>Date</th><th>Action</th></tr></thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.id}>
                    <td><strong>{p.vendor_name}</strong></td>
                    <td>{Number(p.amount).toLocaleString()}</td>
                    <td><span className={`badge ${p.payment_type === 'Daily' ? 'badge-info' : p.payment_type === 'Weekly' ? 'badge-warning' : 'badge-success'}`}>{p.payment_type}</span></td>
                    <td>{new Date(p.payment_date).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(p.id)}><Trash2 size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal" style={{ maxWidth: 420 }}>
            <div className="modal-header">
              <h3>Record Payment</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Vendor *</label>
                  <select className="form-control" required value={form.vendor_id} onChange={e => setForm({ ...form, vendor_id: e.target.value })}>
                    <option value="">— Select Vendor —</option>
                    {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Amount (XAF) *</label>
                    <input className="form-control" type="number" min="1" required value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Payment Type *</label>
                    <select className="form-control" value={form.payment_type} onChange={e => setForm({ ...form, payment_type: e.target.value })}>
                      <option>Daily</option>
                      <option>Weekly</option>
                      <option>Monthly</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Payment Date *</label>
                  <input className="form-control" type="date" required value={form.payment_date} onChange={e => setForm({ ...form, payment_date: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Record Payment'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
