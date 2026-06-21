import React, { useState, useEffect } from 'react';
import { Users, CheckCircle, XCircle, LayoutGrid, DollarSign, Home } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function Dashboard() {
  const { admin } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard').then(r => { setStats(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const chartData = stats ? [
    { name: 'Paid', value: stats.paid_vendors, fill: '#10B981' },
    { name: 'Unpaid', value: stats.unpaid_vendors, fill: '#EF4444' },
    { name: 'Available Stalls', value: stats.available_stalls, fill: '#3B82F6' },
    { name: 'Occupied Stalls', value: stats.occupied_stalls, fill: '#F97316' },
  ] : [];

  const statCards = stats ? [
    { label: 'Total Vendors', value: stats.total_vendors, icon: <Users size={20} />, bg: '#EFF6FF', color: '#1E3A8A' },
    { label: 'Paid Vendors', value: stats.paid_vendors, icon: <CheckCircle size={20} />, bg: '#D1FAE5', color: '#065F46' },
    { label: 'Unpaid Vendors', value: stats.unpaid_vendors, icon: <XCircle size={20} />, bg: '#FEE2E2', color: '#991B1B' },
    { label: 'Total Stalls', value: stats.total_stalls, icon: <LayoutGrid size={20} />, bg: '#EDE9FE', color: '#5B21B6' },
    { label: 'Available Stalls', value: stats.available_stalls, icon: <Home size={20} />, bg: '#D1FAE5', color: '#065F46' },
    { label: 'Total Revenue', value: `XAF ${Number(stats.total_revenue).toLocaleString()}`, icon: <DollarSign size={20} />, bg: '#FEF3C7', color: '#92400E' },
  ] : [];

  return (
    <Layout>
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Welcome back, {admin?.name} — {admin?.market_name}</p>
      </div>

      {loading ? <div className="loading">Loading...</div> : (
        <>
          <div className="stat-grid">
            {statCards.map((s, i) => (
              <div className="stat-card" key={i}>
                <div className="stat-icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value" style={{ fontSize: typeof s.value === 'string' ? '1.2rem' : '2rem' }}>{s.value}</div>
              </div>
            ))}
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 20, fontWeight: 700 }}>Market Overview</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[6,6,0,0]}>
                  {chartData.map((entry, index) => (
                    <rect key={index} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </Layout>
  );
}
