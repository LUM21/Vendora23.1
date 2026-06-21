import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PRIMARY = '#2563EB';
const ACCENT = '#F59E0B';
const SUCCESS = '#22C55E';
const ERROR = '#EF4444';
const TEXT = '#111827';
const MUTED = '#6B7280';
const BG = '#F9FAFB';

export default function Landing() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const navLinks = ['Home', 'Features', 'How it works', 'Pricing', 'About us'];

  const Btn = ({ children, onClick, variant = 'primary', style = {} }) => (
    <button onClick={onClick} style={{
      padding: '11px 22px', borderRadius: 8, fontWeight: 600, fontSize: 14,
      cursor: 'pointer', fontFamily: 'inherit',
      display: 'inline-flex', alignItems: 'center', gap: 7, transition: 'all .2s',
      background: variant === 'primary' ? PRIMARY : 'white',
      color: variant === 'primary' ? 'white' : TEXT,
      border: variant === 'primary' ? 'none' : '1.5px solid #D1D5DB',
      boxShadow: variant === 'primary' ? '0 4px 14px rgba(37,99,235,.3)' : '0 1px 4px rgba(0,0,0,.06)',
      ...style,
    }}>{children}</button>
  );

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: TEXT, background: '#fff', overflowX: 'hidden' }}>

      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, height: 68,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 48px',
        background: scrolled ? 'rgba(255,255,255,.97)' : 'white',
        boxShadow: scrolled ? '0 1px 12px rgba(0,0,0,.08)' : '0 1px 0 #F3F4F6',
        transition: 'all .25s',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, background: PRIMARY, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 22V12h6v10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 17, lineHeight: 1.1, color: TEXT }}>Vend<span style={{ color: PRIMARY }}>ora</span></div>
            <div style={{ fontSize: 9, color: MUTED, lineHeight: 1 }}>Market Management Simplified</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {navLinks.map((l, i) => (
            <a key={l} href="#" style={{ fontSize: 14, fontWeight: i === 0 ? 600 : 500, color: i === 0 ? PRIMARY : MUTED, textDecoration: 'none', borderBottom: i === 0 ? `2px solid ${PRIMARY}` : 'none', paddingBottom: 2 }}>{l}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button onClick={() => navigate('/login')} style={{ background: 'none', border: 'none', fontWeight: 600, fontSize: 14, color: TEXT, cursor: 'pointer', fontFamily: 'inherit' }}>Login</button>
          <Btn onClick={() => navigate('/signup')}>Get Started</Btn>
        </div>
      </nav>

      <section style={{ paddingTop: 68, display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '88vh', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '55%', background: `linear-gradient(135deg, ${PRIMARY} 0%, #1D4ED8 100%)`, borderBottomLeftRadius: 80, zIndex: 0 }} />
        <div style={{ padding: '60px 48px 60px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: 100, padding: '5px 14px', marginBottom: 20, fontSize: 12, color: PRIMARY, fontWeight: 600, width: 'fit-content' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: PRIMARY, display: 'inline-block' }} />
            Built for African Markets
          </div>
          <h1 style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.18, letterSpacing: '-1px', color: TEXT, marginBottom: 16, maxWidth: 460 }}>
            Manage your market smarter, <span style={{ color: ACCENT }}>not harder.</span>
          </h1>
          <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.7, marginBottom: 28, maxWidth: 400 }}>
            Vendora helps market managers track vendors, stalls, and payments in one simple platform. Built specifically for Cameroonian markets.
          </p>
          <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
            <Btn onClick={() => navigate('/signup')}>
              Start Managing Now
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Btn>
            <Btn variant="secondary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke={PRIMARY} strokeWidth="2"/><path d="M10 8l6 4-6 4V8z" fill={PRIMARY}/></svg>
              See How It Works
            </Btn>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex' }}>
              {['#F59E0B','#2563EB','#22C55E','#EF4444'].map((c, i) => (
                <div key={i} style={{ width: 30, height: 30, borderRadius: '50%', background: c, border: '2px solid white', marginLeft: i ? -8 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: 'white', fontWeight: 700 }}>
                  {['M','J','G','P'][i]}
                </div>
              ))}
            </div>
            <div style={{ fontSize: 13, color: MUTED }}>
              <strong style={{ color: TEXT }}>Trusted by 200+ market managers</strong><br />
              across Cameroon 🇨🇲
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 40px 40px 20px', position: 'relative', zIndex: 1 }}>
          <div style={{ width: '100%', maxWidth: 500 }}>
            <div style={{ background: '#1E293B', borderRadius: '12px 12px 0 0', padding: '7px 7px 0', boxShadow: '0 24px 60px rgba(0,0,0,.4)' }}>
              <div style={{ background: '#0F172A', borderRadius: '7px 7px 0 0', padding: '5px 10px', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
                {['#FF5F57','#FEBC2E','#28C840'].map((c,i) => <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />)}
                <div style={{ flex: 1, background: '#1E293B', borderRadius: 4, height: 16, marginLeft: 6, display: 'flex', alignItems: 'center', paddingLeft: 8 }}>
                  <span style={{ fontSize: 8, color: '#64748B' }}>vendora.app/dashboard</span>
                </div>
              </div>
              <div style={{ display: 'flex', background: '#F8FAFC', minHeight: 290, overflow: 'hidden' }}>
                <div style={{ width: 100, background: '#1E3A8A', padding: '12px 0', flexShrink: 0 }}>
                  <div style={{ padding: '0 10px 8px', marginBottom: 6, borderBottom: '1px solid rgba(255,255,255,.1)' }}>
                    <div style={{ fontSize: 9, fontWeight: 800, color: 'white' }}>Vendora</div>
                  </div>
                  {['Dashboard','Vendors','Stalls','Payments','Reports','Users','Settings','Log out'].map((item, i) => (
                    <div key={i} style={{ padding: '5px 10px', fontSize: 8, fontWeight: i === 0 ? 700 : 400, color: i === 0 ? 'white' : 'rgba(255,255,255,.5)', background: i === 0 ? 'rgba(249,115,22,.2)' : 'transparent', borderLeft: i === 0 ? '2px solid #F97316' : '2px solid transparent' }}>{item}</div>
                  ))}
                </div>
                <div style={{ flex: 1, padding: 10, overflow: 'hidden' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: TEXT }}>Dashboard Overview</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: PRIMARY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: 'white', fontWeight: 700 }}>JA</div>
                      <div style={{ fontSize: 7, color: MUTED, lineHeight: 1.3 }}>John Atangana<br /><span style={{ color: '#9CA3AF' }}>Admin</span></div>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 5, marginBottom: 8 }}>
                    {[
                      { label: 'Total Vendors', value: '241', color: '#EFF6FF', vc: PRIMARY },
                      { label: 'Total Stalls', value: '55', color: '#ECFDF5', vc: SUCCESS },
                      { label: 'Payments Today', value: '125,000 FCFA', color: '#FFFBEB', vc: ACCENT },
                      { label: 'Unpaid Vendors', value: '23', color: '#FEF2F2', vc: ERROR },
                    ].map((s, i) => (
                      <div key={i} style={{ background: s.color, borderRadius: 5, padding: '6px 7px' }}>
                        <div style={{ fontSize: 7, color: MUTED, marginBottom: 2 }}>{s.label}</div>
                        <div style={{ fontSize: i === 2 ? 9 : 11, fontWeight: 800, color: s.vc }}>{s.value}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
                    <div style={{ background: 'white', borderRadius: 5, padding: 7, boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
                      <div style={{ fontSize: 8, fontWeight: 700, color: TEXT, marginBottom: 6 }}>Recent Payments</div>
                      {[
                        { name: 'Marie N.', amt: '10,000 FCFA', s: 'Paid', c: SUCCESS },
                        { name: 'Jean T.', amt: '5,000 FCFA', s: 'Paid', c: SUCCESS },
                        { name: 'Grace D.', amt: '7,500 FCFA', s: 'Pending', c: ACCENT },
                        { name: 'Paul E.', amt: '12,000 FCFA', s: 'Paid', c: SUCCESS },
                      ].map((v, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '3px 0', borderBottom: i < 3 ? '1px solid #F3F4F6' : 'none' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <div style={{ width: 14, height: 14, borderRadius: '50%', background: `${PRIMARY}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 6, fontWeight: 700, color: PRIMARY }}>{v.name[0]}</div>
                            <div>
                              <div style={{ fontSize: 7, fontWeight: 600, color: TEXT }}>{v.name}</div>
                              <div style={{ fontSize: 6, color: MUTED }}>{v.amt}</div>
                            </div>
                          </div>
                          <span style={{ fontSize: 6, fontWeight: 700, padding: '1px 5px', borderRadius: 8, background: `${v.c}20`, color: v.c }}>{v.s}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ background: 'white', borderRadius: 5, padding: 7, boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
                      <div style={{ fontSize: 8, fontWeight: 700, color: TEXT, marginBottom: 6 }}>Payment Summary</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <svg width="54" height="54" viewBox="0 0 60 60">
                          <circle cx="30" cy="30" r="22" fill="none" stroke="#F3F4F6" strokeWidth="10"/>
                          <circle cx="30" cy="30" r="22" fill="none" stroke={SUCCESS} strokeWidth="10" strokeDasharray="87 51" strokeLinecap="round" transform="rotate(-90 30 30)"/>
                          <circle cx="30" cy="30" r="22" fill="none" stroke={ACCENT} strokeWidth="10" strokeDasharray="18 120" strokeLinecap="round" strokeDashoffset="-87" transform="rotate(-90 30 30)"/>
                          <circle cx="30" cy="30" r="22" fill="none" stroke={ERROR} strokeWidth="10" strokeDasharray="13 125" strokeLinecap="round" strokeDashoffset="-105" transform="rotate(-90 30 30)"/>
                        </svg>
                        <div>
                          {[{l:'Paid',p:'65%',c:SUCCESS},{l:'Pending',p:'20%',c:ACCENT},{l:'Unpaid',p:'15%',c:ERROR}].map((x,i)=>(
                            <div key={i} style={{ display:'flex',alignItems:'center',gap:4,marginBottom:4,fontSize:7 }}>
                              <div style={{ width:6,height:6,borderRadius:1,background:x.c }} />
                              <span style={{ color:MUTED }}>{x.l}</span>
                              <span style={{ fontWeight:700,color:TEXT,marginLeft:4 }}>{x.p}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ background: '#94A3B8', height: 12, borderRadius: '0 0 3px 3px', position: 'relative' }}>
              <div style={{ position: 'absolute', bottom: -5, left: '50%', transform: 'translateX(-50%)', width: '55%', height: 5, background: '#64748B', borderRadius: '0 0 6px 6px' }} />
            </div>
            <div style={{ height: 9, background: '#CBD5E1', borderRadius: '0 0 10px 10px', marginTop: 5, width: '108%', marginLeft: '-4%' }} />
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 60px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 26, fontWeight: 700, color: TEXT, marginBottom: 40 }}>Everything you need to run your market smoothly</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}>
            {[
              { icon: '👥', bg: '#EFF6FF', title: 'Vendor Management', desc: 'Register and manage all vendors in your market with ease.' },
              { icon: '💳', bg: '#FFFBEB', title: 'Payment Tracking', desc: 'Track payments, balances and payment history in real-time.' },
              { icon: '🏪', bg: '#ECFDF5', title: 'Stall Management', desc: 'Organize stalls and locations to avoid confusion.' },
              { icon: '📊', bg: '#F5F3FF', title: 'Reports & Analytics', desc: 'Get insights and reports to make better decisions.' },
            ].map((f, i) => (
              <div key={i} style={{ background: 'white', border: '1px solid #F3F4F6', borderRadius: 12, padding: '22px 20px', boxShadow: '0 2px 10px rgba(0,0,0,.05)', transition: 'all .2s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,.1)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                <div style={{ width: 44, height: 44, background: f.bg, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 14 }}>{f.icon}</div>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: TEXT, marginBottom: 7 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 60px', background: BG }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 26, fontWeight: 700, color: TEXT, marginBottom: 48 }}>How Vendora works</h2>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: 32, left: '12%', right: '12%', height: 2, background: '#E5E7EB', zIndex: 0 }}>
              <div style={{ width: '100%', height: '100%', background: `repeating-linear-gradient(90deg,${PRIMARY} 0,${PRIMARY} 8px,transparent 8px,transparent 20px)`, opacity: .35 }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, position: 'relative', zIndex: 1 }}>
              {[
                { icon: '👥', num: 1, title: 'Add Vendors', desc: 'Register vendors and their business information.' },
                { icon: '🏪', num: 2, title: 'Assign Stalls', desc: 'Assign stalls and manage their locations.' },
                { icon: '💳', num: 3, title: 'Track Payments', desc: 'Record payments and track outstanding balances.' },
                { icon: '📊', num: 4, title: 'View Reports', desc: 'View reports and analytics anytime, anywhere.' },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ position: 'relative', display: 'inline-block', marginBottom: 14 }}>
                    <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'white', border: '2px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, boxShadow: '0 2px 8px rgba(0,0,0,.07)' }}>{s.icon}</div>
                    <div style={{ position: 'absolute', bottom: -2, right: -2, width: 18, height: 18, borderRadius: '50%', background: PRIMARY, color: 'white', fontSize: 9, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white' }}>{s.num}</div>
                  </div>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: TEXT, marginBottom: 5 }}>{s.title}</h3>
                  <p style={{ fontSize: 12, color: MUTED, lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 60px', background: '#fff' }}>
        <div style={{ maxWidth: 1060, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 64px 1fr', alignItems: 'stretch' }}>
          <div style={{ background: '#FEF2F2', borderRadius: '12px 0 0 12px', padding: '36px 32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <span style={{ fontSize: 24 }}>😟</span>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#B91C1C' }}>The challenges you face</h3>
            </div>
            {['Lost records and missing data','Payment confusion and disputes','Disorganized stall allocation','Time-consuming manual work','No real-time insights'].map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: ERROR, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ color: 'white', fontSize: 10, fontWeight: 800 }}>✕</span>
                </div>
                <span style={{ fontSize: 14, color: '#374151' }}>{p}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: TEXT, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, boxShadow: '0 4px 12px rgba(0,0,0,.2)' }}>VS</div>
          </div>
          <div style={{ background: '#ECFDF5', borderRadius: '0 12px 12px 0', padding: '36px 32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <span style={{ fontSize: 24 }}>😊</span>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#065F46' }}>With Vendora</h3>
            </div>
            {['All data is stored securely','Clear payment tracking','Organized market operations','Save time and work efficiently','Real-time insights at your fingertips'].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: SUCCESS, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ color: 'white', fontSize: 10, fontWeight: 800 }}>✓</span>
                </div>
                <span style={{ fontSize: 14, color: '#374151' }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '52px 60px', background: BG, borderTop: '1px solid #F3F4F6', borderBottom: '1px solid #F3F4F6' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 20, fontWeight: 700, color: TEXT, marginBottom: 32 }}>Trusted by market managers across Cameroon</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
            {[
              { icon: '👥', value: '200+', label: 'Active Managers', ic: PRIMARY },
              { icon: '🏪', value: '50+', label: 'Markets', ic: '#059669' },
              { icon: '🧑‍💼', value: '5,000+', label: 'Vendors Managed', ic: ACCENT },
              { icon: '💰', value: '100M+ FCFA', label: 'Payments Tracked', ic: '#7C3AED' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'white', borderRadius: 10, padding: '16px 14px', boxShadow: '0 2px 8px rgba(0,0,0,.05)' }}>
                <div style={{ width: 40, height: 40, borderRadius: 9, background: `${s.ic}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{s.icon}</div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: s.ic, lineHeight: 1.2 }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 1 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 60px', background: `linear-gradient(135deg, ${PRIMARY} 0%, #1D4ED8 100%)`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 28, position: 'relative', zIndex: 1 }}>
          <div>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: 'white', marginBottom: 6 }}>Ready to transform your market management?</h2>
            <p style={{ color: 'rgba(255,255,255,.75)', fontSize: 14 }}>Join hundreds of market managers already using Vendora.</p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => navigate('/signup')} style={{ padding: '11px 22px', borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit', background: 'white', color: PRIMARY, border: 'none' }}>Create Free Account</button>
            <button onClick={() => navigate('/login')} style={{ padding: '11px 22px', borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit', background: 'rgba(255,255,255,.12)', color: 'white', border: '1.5px solid rgba(255,255,255,.35)' }}>Login</button>
          </div>
        </div>
      </section>

      <footer style={{ background: '#0F172A', color: 'rgba(255,255,255,.55)', padding: '0 0 24px' }}>
        <div style={{ borderBottom: '1px solid rgba(255,255,255,.08)', padding: '48px 60px 40px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', gap: 40 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <div style={{ width: 28, height: 28, background: PRIMARY, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>🏪</div>
                <span style={{ fontWeight: 800, fontSize: 16, color: 'white' }}>Vend<span style={{ color: PRIMARY }}>ora</span></span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 210, marginBottom: 20 }}>Market Management Made Simple. Empowering communities through smarter market management.</p>
              <div style={{ display: 'flex', gap: 8 }}>
                {[{label:'f'},{label:'𝕏'},{label:'▶'},{label:'in'}].map((s, i) => (
                  <div key={i} style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'rgba(255,255,255,.7)', cursor: 'pointer', transition: 'all .2s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = PRIMARY; e.currentTarget.style.color = 'white'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.08)'; e.currentTarget.style.color = 'rgba(255,255,255,.7)'; }}>
                    {s.label}
                  </div>
                ))}
              </div>
            </div>
            {[
              { title: 'Product', links: [{ label: 'Features', sub: 'All platform features' },{ label: 'How it works', sub: 'Step-by-step guide' },{ label: 'Pricing', sub: 'Plans & billing' },{ label: 'FAQ', sub: 'Common questions' }], cls: 'lbl' },
              { title: 'Company', links: [{ label: 'About us', sub: 'Our mission & team' },{ label: 'Blog', sub: 'News & updates' },{ label: 'Contact us', sub: 'Get in touch' },{ label: 'Careers', sub: 'Join our team' }], cls: 'lbl2' },
              { title: 'Legal', links: [{ label: 'Privacy Policy', sub: 'How we use your data' },{ label: 'Terms of Service', sub: 'Usage agreement' },{ label: 'Cookie Policy', sub: 'Cookie preferences' },{ label: 'Security', sub: 'Our security practices' }], cls: 'lbl3' },
            ].map((col, ci) => (
              <div key={ci}>
                <div style={{ fontWeight: 700, color: 'white', fontSize: 14, marginBottom: 6, paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,.1)' }}>
                  {col.title} <span style={{ color: PRIMARY, fontWeight: 400, fontSize: 12 }}>→</span>
                </div>
                <div style={{ marginTop: 14 }}>
                  {col.links.map((l, i) => (
                    <div key={i} style={{ marginBottom: 14, cursor: 'pointer' }}
                      onMouseEnter={e => { const el = e.currentTarget.querySelector('.' + col.cls); if(el) el.style.color = 'white'; }}
                      onMouseLeave={e => { const el = e.currentTarget.querySelector('.' + col.cls); if(el) el.style.color = 'rgba(255,255,255,.55)'; }}>
                      <div className={col.cls} style={{ fontSize: 13, color: 'rgba(255,255,255,.55)', fontWeight: 500, transition: 'color .15s' }}>{l.label}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,.28)', marginTop: 1 }}>{l.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '20px 60px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
          <span>© 2024 Vendora. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy','Terms','Cookies'].map(l => <span key={l} style={{ cursor: 'pointer', color: 'rgba(255,255,255,.4)' }}>{l}</span>)}
          </div>
        </div>
      </footer>

    </div>
  );
}