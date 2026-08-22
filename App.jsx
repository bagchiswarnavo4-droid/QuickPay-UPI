import React, { useState, useRef, useEffect } from 'react';
import {
  Search, Bell, QrCode, ScanLine, Send, Download, Smartphone,
  Building2, Receipt, Zap, Droplets, Wifi, Tv, ShieldCheck,
  Home, Store, TrendingUp, Clock, ChevronRight, ArrowUpRight,
  ArrowDownLeft, CheckCircle2, X, CreditCard, IndianRupee,
  Gift, Wallet, Eye, EyeOff, Lock
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import './index.css';

const CORRECT_PIN = '1234';

/* ===== MOCK DATA ===== */
const CONTACTS = [
  { id: 1, name: 'Priya', initial: 'P', color: '#7c3aed' },
  { id: 2, name: 'Rahul', initial: 'R', color: '#0891b2' },
  { id: 3, name: 'Sneha', initial: 'S', color: '#e11d48' },
  { id: 4, name: 'Amit', initial: 'A', color: '#059669' },
  { id: 5, name: 'Kavita', initial: 'K', color: '#d97706' },
  { id: 6, name: 'Vikram', initial: 'V', color: '#4f46e5' },
];

const TRANSACTIONS = [
  { id: 1, name: 'Priya Sharma', upi: 'priya@oksbi', amount: 2500, type: 'sent', date: 'Today, 2:30 PM' },
  { id: 2, name: 'Salary Credit', upi: 'HDFC Bank', amount: 45000, type: 'received', date: 'Today, 10:00 AM' },
  { id: 3, name: 'Swiggy', upi: 'swiggy@axisbank', amount: 456, type: 'sent', date: 'Yesterday' },
  { id: 4, name: 'Rahul Kumar', upi: 'rahul@paytm', amount: 1200, type: 'received', date: 'Yesterday' },
  { id: 5, name: 'Amazon Pay', upi: 'amazon@apl', amount: 3299, type: 'sent', date: '14 May' },
  { id: 6, name: 'Electricity Bill', upi: 'BESCOM', amount: 1850, type: 'sent', date: '13 May' },
];

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showPayModal, setShowPayModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [payData, setPayData] = useState({ upi: '', amount: '', note: '' });
  const [successData, setSuccessData] = useState({});

  // PIN & Balance visibility
  const [balanceVisible, setBalanceVisible] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pin, setPin] = useState(['', '', '', '']);
  const [pinError, setPinError] = useState(false);
  const pinRefs = [useRef(), useRef(), useRef(), useRef()];
  const hideTimerRef = useRef(null);

  const handlePinChange = (index, value) => {
    if (value.length > 1) return;
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    setPinError(false);

    if (value && index < 3) {
      pinRefs[index + 1].current?.focus();
    }

    // Auto-submit when all 4 digits entered
    if (index === 3 && value) {
      const fullPin = newPin.join('');
      if (fullPin === CORRECT_PIN) {
        setShowPinModal(false);
        setBalanceVisible(true);
        setPin(['', '', '', '']);
        // Auto-hide after 30 seconds
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        hideTimerRef.current = setTimeout(() => setBalanceVisible(false), 30000);
      } else {
        setPinError(true);
        setPin(['', '', '', '']);
        setTimeout(() => pinRefs[0].current?.focus(), 100);
      }
    }
  };

  const handlePinKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      pinRefs[index - 1].current?.focus();
    }
  };

  const openPinModal = () => {
    if (balanceVisible) {
      setBalanceVisible(false);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    } else {
      setPin(['', '', '', '']);
      setPinError(false);
      setShowPinModal(true);
      setTimeout(() => pinRefs[0].current?.focus(), 200);
    }
  };

  useEffect(() => {
    return () => { if (hideTimerRef.current) clearTimeout(hideTimerRef.current); };
  }, []);

  const handlePay = () => {
    if (!payData.upi || !payData.amount) return;
    setSuccessData({ amount: payData.amount, to: payData.upi });
    setShowPayModal(false);
    setShowSuccess(true);
    setPayData({ upi: '', amount: '', note: '' });
  };

  const closeSuccess = () => {
    setShowSuccess(false);
    setSuccessData({});
  };

  return (
    <div className="app-shell">
      {/* ===== HEADER ===== */}
      <header className="app-header">
        <div className="header-top">
          <div className="header-user">
            <div className="user-avatar">A</div>
            <div className="user-info">
              <h3>Hi, Alex 👋</h3>
              <div className="user-upi">alex@okicici</div>
            </div>
          </div>
          <div className="header-actions">
            <button className="header-btn" onClick={() => setShowQR(true)}>
              <QrCode size={18} />
            </button>
            <button className="header-btn">
              <Bell size={18} />
            </button>
          </div>
        </div>

        <div className="search-bar">
          <Search size={18} />
          <span>Pay by name, UPI ID, or number</span>
        </div>
      </header>

      {/* ===== SCROLLABLE CONTENT ===== */}
      <div className="scrollable-content">

        {/* Balance Card */}
        <div className="balance-card anim-in anim-delay-1">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="balance-label">UPI Wallet Balance</div>
            <button onClick={openPinModal} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)', padding: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
              {balanceVisible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {balanceVisible ? (
            <>
              <div className="balance-amount" style={{ animation: 'fadeInUp 0.3s ease' }}><span>₹</span>1,24,562</div>
              <div className="balance-change">
                <TrendingUp size={12} /> +₹4,250 today
              </div>
            </>
          ) : (
            <div className="balance-hidden" onClick={openPinModal}>
              <Lock size={18} />
              <span>Tap to view balance</span>
              <span className="balance-dots">••••••</span>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="action-grid anim-in anim-delay-2">
          <div className="action-grid-title">Money Transfers</div>
          <div className="action-items">
            <div className="action-item" onClick={() => setShowQR(true)}>
              <div className="action-icon blue"><ScanLine size={24} /></div>
              <span className="action-label">Scan & Pay</span>
            </div>
            <div className="action-item" onClick={() => setShowPayModal(true)}>
              <div className="action-icon green"><Send size={24} /></div>
              <span className="action-label">To UPI ID</span>
            </div>
            <div className="action-item" onClick={() => setShowPayModal(true)}>
              <div className="action-icon purple"><Smartphone size={24} /></div>
              <span className="action-label">To Mobile</span>
            </div>
            <div className="action-item" onClick={() => setShowPayModal(true)}>
              <div className="action-icon orange"><Building2 size={24} /></div>
              <span className="action-label">To Bank</span>
            </div>
            <div className="action-item" onClick={openPinModal}>
              <div className="action-icon teal"><ShieldCheck size={24} /></div>
              <span className="action-label">Check Balance</span>
            </div>
            <div className="action-item">
              <div className="action-icon pink"><Receipt size={24} /></div>
              <span className="action-label">Self Transfer</span>
            </div>
            <div className="action-item">
              <div className="action-icon cyan"><CreditCard size={24} /></div>
              <span className="action-label">Pay Bills</span>
            </div>
            <div className="action-item">
              <div className="action-icon red"><Gift size={24} /></div>
              <span className="action-label">Gift Card</span>
            </div>
          </div>
        </div>

        {/* Promo Banner */}
        <div className="promo-banner anim-in anim-delay-3">
          <div className="promo-text">
            <h4>💸 Send Money & Win!</h4>
            <p>Get assured cashback on every UPI transfer</p>
          </div>
          <div className="promo-cashback">
            <IndianRupee size={14} /> Up to ₹200
          </div>
        </div>

        {/* Recent Contacts */}
        <div className="recent-contacts anim-in anim-delay-4">
          <div className="section-header">
            <span className="section-title">Recent People</span>
            <button className="section-link">View All <ChevronRight size={14} style={{ verticalAlign: 'middle' }} /></button>
          </div>
          <div className="contacts-scroll">
            {CONTACTS.map(c => (
              <div key={c.id} className="contact-item" onClick={() => { setPayData({ ...payData, upi: `${c.name.toLowerCase()}@upi` }); setShowPayModal(true); }}>
                <div className="contact-avatar" style={{ background: c.color }}>
                  {c.initial}
                </div>
                <span className="contact-name">{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recharge & Bills */}
        <div className="action-grid anim-in anim-delay-5">
          <div className="action-grid-title">Recharge & Bills</div>
          <div className="bill-grid">
            <div className="action-item">
              <div className="action-icon blue"><Smartphone size={22} /></div>
              <span className="action-label">Mobile</span>
            </div>
            <div className="action-item">
              <div className="action-icon orange"><Zap size={22} /></div>
              <span className="action-label">Electricity</span>
            </div>
            <div className="action-item">
              <div className="action-icon cyan"><Droplets size={22} /></div>
              <span className="action-label">Water</span>
            </div>
            <div className="action-item">
              <div className="action-icon purple"><Wifi size={22} /></div>
              <span className="action-label">Broadband</span>
            </div>
            <div className="action-item">
              <div className="action-icon teal"><Tv size={22} /></div>
              <span className="action-label">DTH</span>
            </div>
            <div className="action-item">
              <div className="action-icon pink"><Wallet size={22} /></div>
              <span className="action-label">Insurance</span>
            </div>
            <div className="action-item">
              <div className="action-icon green"><Building2 size={22} /></div>
              <span className="action-label">Rent</span>
            </div>
            <div className="action-item">
              <div className="action-icon red"><Receipt size={22} /></div>
              <span className="action-label">More</span>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="transaction-list anim-in anim-delay-5">
          <div className="section-header">
            <span className="section-title">Transaction History</span>
            <button className="section-link">See All <ChevronRight size={14} style={{ verticalAlign: 'middle' }} /></button>
          </div>
          {TRANSACTIONS.map(tx => (
            <div key={tx.id} className="tx-item">
              <div className={`tx-avatar ${tx.type}`}>
                {tx.type === 'sent' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
              </div>
              <div className="tx-details">
                <div className="tx-name">{tx.name}</div>
                <div className="tx-date">{tx.date} · {tx.upi}</div>
              </div>
              <div className={`tx-amount ${tx.type === 'sent' ? 'debit' : 'credit'}`}>
                {tx.type === 'sent' ? '-' : '+'}₹{tx.amount.toLocaleString('en-IN')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== SCAN FAB ===== */}
      <button className="scan-fab" onClick={() => setShowQR(true)}>
        <ScanLine size={26} />
      </button>

      {/* ===== BOTTOM NAV ===== */}
      <nav className="bottom-nav">
        <button className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
          <Home size={22} />
          <span className="nav-label">Home</span>
        </button>
        <button className={`nav-item ${activeTab === 'store' ? 'active' : ''}`} onClick={() => setActiveTab('store')}>
          <Store size={22} />
          <span className="nav-label">Store</span>
        </button>
        <div style={{ width: 58 }}></div> {/* spacer for FAB */}
        <button className={`nav-item ${activeTab === 'wealth' ? 'active' : ''}`} onClick={() => setActiveTab('wealth')}>
          <TrendingUp size={22} />
          <span className="nav-label">Wealth</span>
        </button>
        <button className={`nav-item ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>
          <Clock size={22} />
          <span className="nav-label">History</span>
        </button>
      </nav>

      {/* ===== PAY MODAL ===== */}
      {showPayModal && (
        <div className="modal-overlay" onClick={() => setShowPayModal(false)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div className="modal-handle" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="modal-title">Send Money</div>
              <button onClick={() => setShowPayModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)', padding: 4 }}>
                <X size={22} />
              </button>
            </div>

            <div className="input-group">
              <label className="input-label">UPI ID or Mobile Number</label>
              <input
                className="input-field"
                placeholder="e.g. name@upi or 9876543210"
                value={payData.upi}
                onChange={e => setPayData({ ...payData, upi: e.target.value })}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Amount</label>
              <input
                className="input-field amount-input"
                type="number"
                placeholder="₹ 0"
                value={payData.amount}
                onChange={e => setPayData({ ...payData, amount: e.target.value })}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Note (Optional)</label>
              <input
                className="input-field"
                placeholder="What's this for?"
                value={payData.note}
                onChange={e => setPayData({ ...payData, note: e.target.value })}
              />
            </div>

            <button
              className="btn-pay"
              onClick={handlePay}
              disabled={!payData.upi || !payData.amount}
            >
              Pay ₹{payData.amount || '0'}
            </button>
          </div>
        </div>
      )}

      {/* ===== SUCCESS SCREEN ===== */}
      {showSuccess && (
        <div className="success-screen">
          <div className="success-checkmark">
            <CheckCircle2 size={52} />
          </div>
          <div className="success-amount">₹{Number(successData.amount).toLocaleString('en-IN')}</div>
          <div className="success-label">Payment Successful!</div>
          <div className="success-to">Sent to {successData.to}</div>
          <button className="success-done-btn" onClick={closeSuccess}>Done</button>
        </div>
      )}

      {/* ===== QR CODE OVERLAY ===== */}
      {showQR && (
        <div className="qr-overlay">
          <div className="qr-label">Scan to Pay Me</div>
          <div className="qr-box">
            <QRCodeSVG
              value="upi://pay?pa=alex@okicici&pn=Alex&cu=INR"
              size={200}
              fgColor="#002970"
              bgColor="#ffffff"
              level="H"
              includeMargin={false}
            />
          </div>
          <div className="qr-upi">alex@okicici</div>
          <button className="qr-close-btn" onClick={() => setShowQR(false)}>Close</button>
        </div>
      )}

      {/* ===== PIN MODAL ===== */}
      {showPinModal && (
        <div className="modal-overlay" onClick={() => setShowPinModal(false)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()} style={{ textAlign: 'center' }}>
            <div className="modal-handle" />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowPinModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)', padding: 4 }}>
                <X size={22} />
              </button>
            </div>

            <div className="pin-lock-icon">
              <Lock size={28} />
            </div>
            <div className="modal-title" style={{ textAlign: 'center' }}>Enter UPI PIN</div>
            <p style={{ color: 'var(--text-light)', fontSize: 13, marginBottom: 24, marginTop: -12 }}>Enter your 4-digit PIN to view balance</p>

            <div className="pin-inputs">
              {pin.map((digit, i) => (
                <input
                  key={i}
                  ref={pinRefs[i]}
                  className={`pin-digit ${pinError ? 'pin-error' : ''} ${digit ? 'pin-filled' : ''}`}
                  type="password"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handlePinChange(i, e.target.value)}
                  onKeyDown={e => handlePinKeyDown(i, e)}
                />
              ))}
            </div>

            {pinError && (
              <p className="pin-error-text">Incorrect PIN. Try again.</p>
            )}

            <p style={{ color: 'var(--text-light)', fontSize: 11, marginTop: 20 }}>Default PIN: 1234</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
