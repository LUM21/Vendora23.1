import React, { useState, useEffect } from 'react';
import { Plus, Trash2, X, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import Layout from '../components/Layout';
import api from '../utils/api';

const emptyForm = { vendor_id: '', content: '', note_date: new Date().toISOString().split('T')[0] };

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchData = () => {
    Promise.all([api.get('/notes'), api.get('/vendors')])
      .then(([n, v]) => { setNotes(n.data); setVendors(v.data); setLoading(false); })
      .catch(() => setLoading(false));
  };
  useEffect(() => { fetchData(); }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/notes', form);
      toast.success('Note added.');
      setModal(false); setForm(emptyForm); fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Error.'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    try { await api.delete(`/notes/${id}`); toast.success('Note deleted.'); fetchData(); }
    catch (err) { toast.error('Error.'); }
  };

  return (
    <Layout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Notes</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 2 }}>Special remarks and explanations for vendors</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal(true)}><Plus size={16} /> Add Note</button>
      </div>

      {loading ? <div className="loading">Loading...</div> : notes.length === 0 ? (
        <div className="card"><div className="empty-state"><FileText size={40} /><p>No notes yet.</p></div></div>
      ) : (
        <div style={{ display: 'grid', gap: 14 }}>
          {notes.map(n => (
            <div key={n.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 6 }}>
                  <strong>{n.vendor_name}</strong>
                  <span className="badge badge-info">{new Date(n.note_date).toLocaleDateString()}</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{n.content}</p>
              </div>
              <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)', marginLeft: 16, flexShrink: 0 }} onClick={() => handleDelete(n.id)}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal" style={{ maxWidth: 460 }}>
            <div className="modal-header">
              <h3>Add Note</h3>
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
                <div className="form-group">
                  <label>Date *</label>
                  <input className="form-control" type="date" required value={form.note_date} onChange={e => setForm({ ...form, note_date: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Note *</label>
                  <textarea className="form-control" rows={4} required placeholder="e.g. Vendor requested exemption this week due to family emergency." value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Add Note'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
