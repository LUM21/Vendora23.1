import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, LayoutGrid, CreditCard, BarChart2, FileText, LogOut, QrCode } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const navItems = [
  { path: '/dashboard',  icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { path: '/vendors',    icon: <Users size={18} />,           label: 'Vendors' },
  { path: '/stalls',     icon: <LayoutGrid size={18} />,      label: 'Stalls' },
  { path: '/payments',   icon: <CreditCard size={18} />,      label: 'Payments' },
  { path: '/reports',    icon: <BarChart2 size={18} />,       label: 'Reports' },
  { path: '/notes',      icon: <FileText size={18} />,        label: 'Notes' },
  { path: '/qr-payment', icon: <QrCode size={18} />,          label: 'QR Payment' },
];

export default function Layout({ children }) {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); toast.success('Logged out.'); navigate('/'); };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h1>Vend<span>ora</span></h1>
          <div className="sidebar-market">{admin?.market_name}</div>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <button key={item.path} className={`nav-item ${location.pathname === item.path ? 'active' : ''}`} onClick={() => navigate(item.path)}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white' }}>{admin?.name}</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>Admin</div>
          </div>
          <button className="btn btn-ghost" style={{ color: 'rgba(255,255,255,0.6)', padding: '6px 0', width: '100%' }} onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}