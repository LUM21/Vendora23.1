import React, { useState, useEffect } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import Layout from '../components/Layout';
import api from '../utils/api';

export default function Stalls() {
  const [stalls, setStalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [stallNumber, setStallNumber] = useState('');
  const [saving, setSaving] = useState(false);
  const [view, setView] = useState('grid');

  const fetchStalls = () => {
    api.get('/stalls').then(r => { setStalls(r.data); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { fetchStalls(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/stalls', { stall_number: stallNumber });
      toast.success('Stall created.');
      setModal(false); setStallNumber(''); fetchStalls();
    } catch (err) { toast.error(err.response?.data?.message || 'Error creating stall.'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this stall?')) return;
    try { await api.delete(`/stalls/${id}`); toast.success('Stall deleted.'); fetchStalls(); }
    catch (err) { toast.error(err.response?.data?.message || 'Error.'); }
  };

  const available = stalls.filter(s => s.status === 'available').length;
  const occupied = stalls.filter(s => s.status === 'occupied').length;

  return (
    <Layout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Stalls</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 2 }}>
            {available} available · {occupied} occupied
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className={`btn ${view === 'grid' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setView('grid')}>Grid</button>
          <button className={`btn ${view === 'table' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setView('table')}>Table</button>
          <button className="btn btn-secondary" onClick={() => setModal(true)}><Plus size={16} /> Add Stall</button>
        </div>
      </div>

      <div className="card">
        {loading ? <div className="loading">Loading...</div> : stalls.length === 0 ? (
          <div className="empty-state"><p>No stalls created yet. Add your first stall.</p></div>
        ) : view === 'grid' ? (
          <div className="stall-grid">
            {stalls.map(s => (
              <div key={s.id} className={`stall-box ${s.status === 'available' ? 'stall-available' : 'stall-occupied'}`}>
                <div>Stall {s.stall_number}</div>
                <div className="stall-sub">{s.status === 'occupied' ? s.vendor_name || 'Occupied' : 'Available'}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead><tr><th>Stall No.</th><th>Status</th><th>Vendor</th><th>Action</th></tr></thead>
              <tbody>
                {stalls.map(s => (
                  <tr key={s.id}>
                    <td><strong>Stall {s.stall_number}</strong></td>
                    <td><span className={`badge ${s.status === 'available' ? 'badge-success' : 'badge-danger'}`}>{s.status}</span></td>
                    <td>{s.vendor_name || '—'}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(s.id)} disabled={s.status === 'occupied'} title={s.status === 'occupied' ? 'Cannot delete occupied stall' : 'Delete'}>
                        <Trash2 size={14} />
                      </button>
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
          <div className="modal" style={{ maxWidth: 360 }}>
            <div className="modal-header">
              <h3>Add Stall</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleAdd}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Stall Number / ID *</label>
                  <input className="form-control" placeholder="e.g. A01, 105, B2" required value={stallNumber} onChange={e => setStallNumber(e.target.value)} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Create Stall'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
