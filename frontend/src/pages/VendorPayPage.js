import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const PRIMARY = '#1E3A8A';
const ACCENT = '#F59E0B';
const SUCCESS = '#22C55E';
const ERROR = '#EF4444';

export default function VendorPayPage() {
  const { adminId } = useParams();
  const [vendors, setVendors] = useState([]);
  const [marketName, setMarketName] = useState('');
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState('form');
  const [result, setResult] = useState(null);
  const [processingMsg, setProcessingMsg] = useState('');
  const [form, setForm] = useState({ vendor_id: '', amount: '', payment_type: 'Daily', phone_number: '' });

  useEffect(() => {
    axios.get(`${API}/qrpayment/vendors/${adminId}`)
      .then(r => { setVendors(r.data.vendors); setMarketName(r.data.market_name); setLoading(false); })
      .catch(() => setLoading(false));
  }, [adminId]);

  const handlePay = async (e) => {
    e.preventDefault();
    setStep('processing');
    const msgs = ['Connecting to MTN Mobile Money...', 'Sending payment request to your phone...', 'Waiting for your approval...', 'Confirming payment...'];
    for (let i = 0; i < msgs.length; i++) {
      setProcessingMsg(msgs[i]);
      await new Promise(r => setTimeout(r, 800));
    }
    try {
      const { data } = await axios.post(`${API}/qrpayment/pay`, { ...form, admin_id: adminId });
      setResult(data);
      setStep('success');
    } catch { setStep('error'); }
  };

  const reset = () => { setStep('form'); setForm({ vendor_id: '', amount: '', payment_type: 'Daily', phone_number: '' }); setResult(null); };

  const S = {
    page: { minHeight: '100vh', background: `linear-gradient(135deg, ${PRIMARY} 0%, #2563EB 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, fontFamily: "'Inter', sans-serif" },
    card: { background: 'white', borderRadius: 20, width: '100%', maxWidth: 400, boxShadow: '0 25px 60px rgba(0,0,0,.3)', overflow: 'hidden' },
    header: { background: `linear-gradient(135deg, ${PRIMARY} 0%, #2563EB 100%)`, padding: '24px 20px 18px', textAlign: 'center', color: 'white' },
    input: { width: '100%', padding: '10px 12px', border: '1.5px solid #E5E7EB', borderRadius: 8, fontSize: '0.875rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' },
    payBtn: { width: '100%', padding: 14, background: ACCENT, color: 'white', border: 'none', borderRadius: 10, fontSize: '1rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
    successIcon: { width: 64, height: 64, borderRadius: '50%', background: '#D1FAE5', color: '#059669', fontSize: 28, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' },
  };

  if (loading) return <div style={S.page}><div style={{ ...S.card, padding: 40, textAlign: 'center' }}><div style={{ width: 40, height: 40, border: '3px solid #E5E7EB', borderTop: `3px solid ${PRIMARY}`, borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }} /><p style={{ color: '#6B7280' }}>Loading...</p></div></div>;

  return (
    <div style={S.page}>
      <div style={S.card}>
        <div style={S.header}>
          <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>Vend<span style={{ color: ACCENT }}>ora</span></div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: 2 }}>{marketName}</div>
          <div style={{ fontSize: '0.75rem', opacity: .75, marginTop: 2 }}>Market Tax Payment</div>
        </div>

        {step === 'form' && (
          <form onSubmit={handlePay} style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', background: '#FEF3C7', border: '1px solid #F59E0B', borderRadius: 8, padding: '8px 14px', fontSize: '0.8rem', fontWeight: 600, color: '#92400E', marginBottom: 18 }}>
              <span></span> MTN Mobile Money Payment
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#374151', marginBottom: 5 }}>Your Name *</label>
              <select style={S.input} required value={form.vendor_id} onChange={e => setForm({ ...form, vendor_id: e.target.value })}>
                <option value="">— Select your name —</option>
                {vendors.map(v => <option key={v.id} value={v.id}>{v.name} {v.payment_status === 'paid' ? '✓ Paid' : ''}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#374151', marginBottom: 5 }}>MTN MoMo Number *</label>
              <input style={S.input} type="tel" placeholder="e.g. 6XXXXXXXX" required value={form.phone_number} onChange={e => setForm({ ...form, phone_number: e.target.value })} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#374151', marginBottom: 5 }}>Amount (XAF) *</label>
              <input style={S.input} type="number" min="100" placeholder="e.g. 5000" required value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#374151', marginBottom: 5 }}>Payment Period *</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                {['Daily','Weekly','Monthly'].map(t => (
                  <button type="button" key={t} onClick={() => setForm({ ...form, payment_type: t })} style={{ padding: '9px 0', borderRadius: 8, fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit', fontWeight: form.payment_type === t ? 700 : 500, background: form.payment_type === t ? PRIMARY : '#F9FAFB', color: form.payment_type === t ? 'white' : '#374151', border: form.payment_type === t ? `2px solid ${PRIMARY}` : '2px solid #E5E7EB' }}>{t}</button>
                ))}
              </div>
            </div>
            {form.vendor_id && form.amount && (
              <div style={{ background: '#F9FAFB', borderRadius: 10, padding: '12px 14px', marginBottom: 16, border: '1px solid #E5E7EB' }}>
                {[['Vendor', vendors.find(v => v.id == form.vendor_id)?.name], ['Amount', `XAF ${Number(form.amount).toLocaleString()}`], ['Period', form.payment_type]].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 6 }}>
                    <span style={{ color: '#6B7280' }}>{k}</span>
                    <strong style={{ color: k === 'Amount' ? PRIMARY : '#111827' }}>{v}</strong>
                  </div>
                ))}
              </div>
            )}
            <button type="submit" style={S.payBtn}><span></span> Pay with MTN MoMo</button>
            <p style={{ textAlign: 'center', fontSize: '0.72rem', color: '#9CA3AF', marginTop: 10 }}>🔒 Secured by MTN Mobile Money</p>
          </form>
        )}

        {step === 'processing' && (
          <div style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div style={{ position: 'relative', width: 70, height: 70, margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', width: 70, height: 70, border: '4px solid #FEF3C7', borderTop: `4px solid ${ACCENT}`, borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              <span style={{ fontSize: 28 }}></span>
            </div>
            <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 8 }}>Processing Payment</h3>
            <p style={{ color: '#6B7280', fontSize: '0.85rem', marginBottom: 20 }}>{processingMsg}</p>
            <div style={{ background: '#FEF3C7', borderRadius: 10, padding: '10px 14px', fontSize: '0.8rem', color: '#92400E' }}>
              📱 Check your phone for a MoMo approval prompt
            </div>
          </div>
        )}

        {step === 'success' && (
          <div style={{ padding: '36px 20px', textAlign: 'center' }}>
            <div style={S.successIcon}>✓</div>
            <h3 style={{ fontWeight: 800, fontSize: '1.2rem', color: '#065F46', marginBottom: 6 }}>Payment Successful!</h3>
            <p style={{ color: '#6B7280', fontSize: '0.85rem', marginBottom: 20 }}>Your market tax has been recorded</p>
            <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 12, padding: 14, marginBottom: 16, textAlign: 'left' }}>
              <div style={{ fontWeight: 700, fontSize: '0.8rem', textAlign: 'center', marginBottom: 10 }}>🧾 Payment Receipt</div>
              {[['Vendor', result?.vendor_name], ['Amount', `XAF ${Number(result?.amount).toLocaleString()}`], ['Period', result?.payment_type], ['Market', marketName], ['Transaction ID', result?.transaction_id], ['Date', new Date().toLocaleDateString()]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 6, color: '#6B7280' }}>
                  <span>{k}</span><strong style={{ color: '#111827' }}>{v}</strong>
                </div>
              ))}
            </div>
            <div style={{ background: '#D1FAE5', borderRadius: 10, padding: '10px', fontSize: '0.78rem', color: '#065F46', marginBottom: 16 }}>
              ✅ Recorded in {marketName}'s system
            </div>
            <button onClick={reset} style={{ ...S.payBtn, background: '#059669' }}>Make Another Payment</button>
          </div>
        )}

        {step === 'error' && (
          <div style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div style={{ ...S.successIcon, background: '#FEE2E2', color: '#DC2626' }}>✕</div>
            <h3 style={{ fontWeight: 800, color: '#DC2626', marginBottom: 8 }}>Payment Failed</h3>
            <p style={{ color: '#6B7280', fontSize: '0.85rem', marginBottom: 20 }}>Something went wrong. Please try again.</p>
            <button onClick={reset} style={{ ...S.payBtn, background: '#DC2626' }}>Try Again</button>
          </div>
        )}

        <div style={{ padding: '12px', textAlign: 'center', fontSize: '0.7rem', color: '#9CA3AF', borderTop: '1px solid #F3F4F6' }}>
          Powered by <strong>Vendora</strong> · Market Management System
        </div>
      </div>
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );
}