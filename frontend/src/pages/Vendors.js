import React, { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import Layout from '../components/Layout';
import api from '../utils/api';

const emptyForm = { name: '', phone: '', age: '', product_sold: '', vendor_type: 'Roadside', stall_id: '', location_description: '', payment_status: 'unpaid' };

export default function Vendors() {
  const [vendors, setVendors] = useState([]);
  const [stalls, setStalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const fetchData = () => {
    Promise.all([api.get('/vendors'), api.get('/stalls')])
      .then(([v, s]) => { setVendors(v.data); setStalls(s.data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setModal(true); };
  const openEdit = (v) => {
    setForm({ name: v.name, phone: v.phone || '', age: v.age || '', product_sold: v.product_sold || '', vendor_type: v.vendor_type, stall_id: v.stall_id || '', location_description: v.location_description || '', payment_status: v.payment_status });
    setEditId(v.id);
    setModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, stall_id: form.stall_id || null, age: form.age || null };
      if (editId) { await api.put(`/vendors/${editId}`, payload); toast.success('Vendor updated.'); }
      else { await api.post('/vendors', payload); toast.success('Vendor added.'); }
      setModal(false); fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Error saving vendor.'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this vendor?')) return;
    try { await api.delete(`/vendors/${id}`); toast.success('Vendor deleted.'); fetchData(); }
    catch (err) { toast.error(err.response?.data?.message || 'Error deleting vendor.'); }
  };

  const filtered = vendors.filter(v => v.name.toLowerCase().includes(search.toLowerCase()) || (v.product_sold || '').toLowerCase().includes(search.toLowerCase()));
  const availableStalls = stalls.filter(s => s.status === 'available' || s.id === form.stall_id);

  return (
    <Layout>
      <div className="page-header flex justify-between items-center" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2>Vendors</h2>
          <p>Manage all market vendors</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Vendor</button>
      </div>

      <div className="card">
        <div style={{ marginBottom: 16 }}>
          <input className="form-control" placeholder="Search by name or product..." style={{ maxWidth: 320 }}
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {loading ? <div className="loading">Loading...</div> : (
          <div className="table-container">
            {filtered.length === 0 ? (
              <div className="empty-state"><Users size={40} /><p>No vendors found.</p></div>
            ) : (
              <table>
                <thead>
                  <tr><th>Name</th><th>Phone</th><th>Product</th><th>Type</th><th>Stall</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filtered.map(v => (
                    <tr key={v.id}>
                      <td><strong>{v.name}</strong></td>
                      <td>{v.phone || '—'}</td>
                      <td>{v.product_sold || '—'}</td>
                      <td><span className={`badge ${v.vendor_type === 'Shop' ? 'badge-info' : 'badge-warning'}`}>{v.vendor_type}</span></td>
                      <td>{v.stall_number || (v.location_description || '—')}</td>
                      <td><span className={`badge ${v.payment_status === 'paid' ? 'badge-success' : 'badge-danger'}`}>{v.payment_status}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => openEdit(v)}><Pencil size={14} /></button>
                          <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(v.id)}><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3>{editId ? 'Edit Vendor' : 'Add Vendor'}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>Name *</label>
                    <input className="form-control" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input className="form-control" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Age</label>
                    <input className="form-control" type="number" min="16" max="100" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Product Sold</label>
                    <input className="form-control" value={form.product_sold} onChange={e => setForm({ ...form, product_sold: e.target.value })} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Vendor Type *</label>
                    <select className="form-control" value={form.vendor_type} onChange={e => setForm({ ...form, vendor_type: e.target.value, stall_id: '' })}>
                      <option value="Roadside">Roadside</option>
                      <option value="Shop">Shop</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Payment Status</label>
                    <select className="form-control" value={form.payment_status} onChange={e => setForm({ ...form, payment_status: e.target.value })}>
                      <option value="unpaid">Unpaid</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                </div>
                {form.vendor_type === 'Shop' ? (
                  <div className="form-group">
                    <label>Assign Stall</label>
                    <select className="form-control" value={form.stall_id} onChange={e => setForm({ ...form, stall_id: e.target.value })}>
                      <option value="">— Select Stall —</option>
                      {availableStalls.map(s => <option key={s.id} value={s.id}>Stall {s.stall_number}</option>)}
                    </select>
                  </div>
                ) : (
                  <div className="form-group">
                    <label>Location Description</label>
                    <input className="form-control" placeholder="e.g. Near east gate, row 3" value={form.location_description} onChange={e => setForm({ ...form, location_description: e.target.value })} />
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Vendor'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
