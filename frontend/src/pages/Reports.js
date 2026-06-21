import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import Layout from '../components/Layout';
import api from '../utils/api';

const COLORS = ['#10B981', '#EF4444', '#3B82F6', '#F97316'];

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={700}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: 8, padding: '8px 12px', boxShadow: '0 4px 12px rgba(0,0,0,.1)' }}>
        <div style={{ fontWeight: 600, color: '#111827', fontSize: 13 }}>{payload[0].name}</div>
        <div style={{ color: payload[0].fill, fontWeight: 700, fontSize: 15 }}>{payload[0].value}</div>
      </div>
    );
  }
  return null;
};

export default function Reports() {
  const [type, setType] = useState('monthly');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/reports?type=${type}`).then(r => { setData(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, [type]);

  const pieData = data ? [
    { name: 'Paid Vendors', value: data.paid_vendors },
    { name: 'Unpaid Vendors', value: data.unpaid_vendors },
    { name: 'Available Stalls', value: data.available_stalls },
    { name: 'Occupied Stalls', value: data.occupied_stalls },
  ].filter(d => d.value > 0) : [];

  return (
    <Layout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Reports</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 2 }}>Market performance overview</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['daily', 'weekly', 'monthly'].map(t => (
            <button key={t} className={`btn ${type === t ? 'btn-primary' : 'btn-outline'}`} onClick={() => setType(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading ? <div className="loading">Loading...</div> : data && (
        <>
          <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
            {[
              { label: 'Revenue', value: `XAF ${Number(data.total_revenue).toLocaleString()}` },
              { label: 'Paid Vendors', value: data.paid_vendors },
              { label: 'Unpaid Vendors', value: data.unpaid_vendors },
              { label: 'Stall Usage', value: `${data.occupied_stalls}/${data.total_stalls}` },
            ].map((s, i) => (
              <div className="stat-card" key={i}>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value" style={{ fontSize: '1.4rem' }}>{s.value}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="card">
              <h3 style={{ marginBottom: 4, fontWeight: 700 }}>Market Distribution</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 16 }}>Vendors and stalls overview</p>
              {pieData.length === 0 ? (
                <div className="empty-state"><p>No data to display.</p></div>
              ) : (
                <>
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" outerRadius={95} dataKey="value" labelLine={false} label={renderCustomLabel}>
                        {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', justifyContent: 'center', marginTop: 12 }}>
                    {pieData.map((entry, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                        <div style={{ width: 10, height: 10, borderRadius: 2, background: COLORS[i % COLORS.length], flexShrink: 0 }} />
                        <span style={{ color: '#374151' }}>{entry.name}</span>
                        <span style={{ fontWeight: 700, color: COLORS[i % COLORS.length] }}>{entry.value}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="card">
              <h3 style={{ marginBottom: 16, fontWeight: 700 }}>
                {type.charAt(0).toUpperCase() + type.slice(1)} Payments ({data.payments?.length || 0})
              </h3>
              {data.payments?.length === 0 ? (
                <div className="empty-state"><p>No payments in this period.</p></div>
              ) : (
                <div className="table-container" style={{ maxHeight: 280, overflowY: 'auto' }}>
                  <table>
                    <thead><tr><th>Vendor</th><th>Amount</th><th>Type</th><th>Date</th></tr></thead>
                    <tbody>
                      {data.payments.map(p => (
                        <tr key={p.id}>
                          <td>{p.vendor_name}</td>
                          <td>XAF {Number(p.amount).toLocaleString()}</td>
                          <td><span className="badge badge-info">{p.payment_type}</span></td>
                          <td>{new Date(p.payment_date).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}