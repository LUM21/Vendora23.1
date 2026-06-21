import React, { useState, useEffect, useRef } from 'react';
import { QrCode, Printer, Download, RefreshCw } from 'lucide-react';
import Layout from '../components/Layout';
import api from '../utils/api';

export default function QRPaymentPage() {
    const [qrData, setQrData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchQR = () => {
        setLoading(true);
        api.get('/qrpayment/generate')
            .then(r => { setQrData(r.data); setLoading(false); })
            .catch(() => setLoading(false));
    };

    useEffect(() => { fetchQR(); }, []);

    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
      <html><head><title>Vendora QR Code</title>
      <style>
        body { font-family: Arial, sans-serif; text-align: center; padding: 40px; }
        .logo { font-size: 28px; font-weight: 900; color: #1E3A8A; }
        .logo span { color: #F59E0B; }
        h2 { margin: 8px 0; color: #111827; }
        p { color: #6B7280; font-size: 14px; }
        .qr-box { border: 3px solid #1E3A8A; border-radius: 16px; padding: 20px; display: inline-block; margin: 20px 0; }
        .steps { text-align: left; background: #F9FAFB; border-radius: 12px; padding: 20px; margin: 20px auto; max-width: 320px; }
        .step { display: flex; gap: 10px; margin-bottom: 10px; font-size: 13px; align-items: center; }
        .num { width: 22px; height: 22px; background: #1E3A8A; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; flex-shrink: 0; }
        .momo { background: #FEF3C7; border: 1px solid #F59E0B; border-radius: 8px; padding: 10px; font-size: 13px; color: #92400E; font-weight: 600; margin: 16px 0; }
        .footer { font-size: 11px; color: #9CA3AF; margin-top: 20px; border-top: 1px solid #E5E7EB; padding-top: 16px; }
      </style></head>
      <body>
        <div class="logo">Vend<span>ora</span></div>
        <h2>${qrData?.market_name}</h2>
        <p>Scan to pay your market tax via MTN Mobile Money</p>
        <div class="qr-box"><img src="${qrData?.qr}" width="200" height="200" /></div>
        <div class="steps">
          <strong style="font-size:14px;">📱 How to pay:</strong><br/><br/>
          <div class="step"><div class="num">1</div>Open camera and scan this QR code</div>
          <div class="step"><div class="num">2</div>Select your name from the list</div>
          <div class="step"><div class="num">3</div>Enter your MoMo number and amount</div>
          <div class="step"><div class="num">4</div>Approve the payment on your phone</div>
        </div>
        <div class="momo"> Powered by MTN Mobile Money</div>
        <div class="footer">Vendora — Smart Market Management · ${qrData?.url}</div>
      </body></html>
    `);
        printWindow.document.close();
        setTimeout(() => { printWindow.print(); printWindow.close(); }, 500);
    };

    const handleDownload = () => {
        const link = document.createElement('a');
        link.download = `vendora-qr.png`;
        link.href = qrData?.qr;
        link.click();
    };

    return (
        <Layout>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>QR Payment</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 2 }}>Print and post this QR code at your market</p>
                </div>
                <button className="btn btn-outline" onClick={fetchQR}><RefreshCw size={15} /> Regenerate</button>
            </div>

            {loading ? <div className="loading">Generating QR code...</div> : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
                            <QrCode size={20} color="var(--primary)" />
                            <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Market Payment QR Code</h3>
                        </div>
                        <div style={{ border: '3px solid var(--primary)', borderRadius: 16, padding: 20, display: 'inline-block', marginBottom: 20 }}>
                            <img src={qrData?.qr} alt="QR Code" style={{ width: 200, height: 200, display: 'block' }} />
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <div style={{ fontWeight: 700, fontSize: '1rem' }}>{qrData?.market_name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4, wordBreak: 'break-all' }}>{qrData?.url}</div>
                        </div>
                        <div style={{ background: '#FEF3C7', border: '1px solid #F59E0B', borderRadius: 8, padding: '10px', marginBottom: 20, fontSize: '0.8rem', color: '#92400E', fontWeight: 600 }}>
                            MTN Mobile Money
                        </div>
                        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                            <button className="btn btn-primary" onClick={handlePrint}><Printer size={15} /> Print</button>
                            <button className="btn btn-outline" onClick={handleDownload}><Download size={15} /> Download</button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <div className="card">
                            <h3 style={{ fontWeight: 700, marginBottom: 16, fontSize: '1rem' }}> How vendors use it</h3>
                            {[
                                { num: 1, title: 'Scan the QR code', desc: 'Vendor opens camera and scans the code posted at the market' },
                                { num: 2, title: 'Select their name', desc: 'A payment form opens — vendor picks their name from the list' },
                                { num: 3, title: 'Enter payment details', desc: 'Enters MoMo number, amount and Daily/Weekly/Monthly' },
                                { num: 4, title: 'Approve on phone', desc: 'A push notification appears on their MoMo app to approve' },
                                { num: 5, title: 'Payment recorded', desc: 'Instantly saved to the Vendora Payments page' },
                            ].map((s, i) => (
                                <div key={i} style={{ display: 'flex', gap: 12, marginBottom: i < 4 ? 14 : 0 }}>
                                    <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--primary)', color: 'white', fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.num}</div>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{s.title}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>{s.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="card" style={{ background: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                            <h3 style={{ fontWeight: 700, marginBottom: 8, fontSize: '0.9rem', color: 'var(--primary)' }}> Tips</h3>
                            <ul style={{ fontSize: '0.8rem', color: '#1E40AF', paddingLeft: 16, lineHeight: 2 }}>
                                <li>Print on A4 and laminate for durability</li>
                                <li>Post at the market entrance and payment booth</li>
                                <li>Make sure all vendors are registered first</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </Layout>
    );
}