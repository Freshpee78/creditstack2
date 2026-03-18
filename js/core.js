// ═══════════════════════════════════════════
//  CrediStack Engine — Core JS
// ═══════════════════════════════════════════

const DB = {
  get: k => { try { return JSON.parse(localStorage.getItem('cs_'+k)); } catch { return null; } },
  set: (k,v) => localStorage.setItem('cs_'+k, JSON.stringify(v)),
  del: k => localStorage.removeItem('cs_'+k),
};

// ─── Borrower bootstrap ───────────────────
function initBorrower(name, email, phone='') {
  if (DB.get('borrower')) return;
  DB.set('borrower', {
    name, email, phone, dob: '', address: '',
    walletBalance: 0,
    loanAmount: 0, interestAmount: 0, loanStatus: null,
    repaid: 0,
    bvn: null, bankUploaded: false,
    transactions: [],
    twoFA: false, smsAuth: false,
    devices: [
      { id: 1, name: 'Chrome – Windows PC', location: 'Ikeja, Lagos', current: true, time: 'Now' }
    ],
    loginActivity: [
      { time: new Date().toLocaleTimeString(), device: 'Chrome – Windows PC', location: 'Ikeja, Lagos', status: 'success' }
    ]
  });
}

// ─── Lender bootstrap ─────────────────────
function initLender() {
  if (DB.get('lender_apps')) return;
  DB.set('lender_apps', [
    {
      id: 1001, name: 'Adaeze Nwosu', initials: 'AN', company: 'Nwosu Fabrics Ltd',
      email: 'adaeze@nwosufabrics.com', phone: '+234 802 111 3344',
      amount: 450000, interest: 45000, status: 'pending',
      bvn: '22198765432', bankUploaded: true, scoreGenerated: true,
      score: 79, band: 'B', submittedAt: '3 days ago',
      transactions: [
        { date: 'Mar 2024', desc: 'Business Revenue', credit: 380000, debit: 0 },
        { date: 'Mar 2024', desc: 'Staff Wages', credit: 0, debit: 95000 },
        { date: 'Feb 2024', desc: 'Business Revenue', credit: 360000, debit: 0 },
        { date: 'Feb 2024', desc: 'Supplier Payment', credit: 0, debit: 110000 },
        { date: 'Jan 2024', desc: 'Business Revenue', credit: 395000, debit: 0 },
        { date: 'Jan 2024', desc: 'Utilities', credit: 0, debit: 42000 },
      ],
      riskBreakdown: { incomeStability: 80, cashFlow: 74, liquidity: 68, expenseConsistency: 82 },
      financials: { avgIncome: 378000, avgExpenses: 247000, netCashFlow: 131000, dti: 0.21 }
    },
    {
      id: 1002, name: 'Emeka Okafor', initials: 'EO', company: 'Okafor Logistics',
      email: 'emeka@okaforlogistics.ng', phone: '+234 803 222 4455',
      amount: 750000, interest: 75000, status: 'new',
      bvn: '22287654321', bankUploaded: true, scoreGenerated: false,
      score: null, band: null, submittedAt: '6 hours ago',
      transactions: [
        { date: 'Mar 2024', desc: 'Freight Revenue', credit: 610000, debit: 0 },
        { date: 'Mar 2024', desc: 'Fuel & Maintenance', credit: 0, debit: 185000 },
        { date: 'Feb 2024', desc: 'Freight Revenue', credit: 570000, debit: 0 },
        { date: 'Feb 2024', desc: 'Driver Salaries', credit: 0, debit: 140000 },
      ],
      riskBreakdown: { incomeStability: 75, cashFlow: 68, liquidity: 62, expenseConsistency: 71 },
      financials: { avgIncome: 590000, avgExpenses: 325000, netCashFlow: 265000, dti: 0.26 }
    },
    {
      id: 1003, name: 'Fatima Bello', initials: 'FB', company: 'Bello Agro Supplies',
      email: 'fatima@bellagrosupp.com', phone: '+234 801 333 5566',
      amount: 200000, interest: 20000, status: 'approved',
      bvn: '22376543210', bankUploaded: true, scoreGenerated: true,
      score: 85, band: 'A', submittedAt: '1 week ago',
      transactions: [],
      riskBreakdown: { incomeStability: 88, cashFlow: 82, liquidity: 79, expenseConsistency: 84 },
      financials: { avgIncome: 250000, avgExpenses: 120000, netCashFlow: 130000, dti: 0.14 }
    },
    {
      id: 1004, name: 'Chukwudi Eze', initials: 'CE', company: 'EzeBuilt Construction',
      email: 'chukwudi@ezebuilt.com', phone: '+234 805 444 6677',
      amount: 300000, interest: 30000, status: 'rejected',
      bvn: '22465432109', bankUploaded: true, scoreGenerated: true,
      score: 44, band: 'D', submittedAt: '4 days ago',
      transactions: [],
      riskBreakdown: { incomeStability: 40, cashFlow: 45, liquidity: 38, expenseConsistency: 48 },
      financials: { avgIncome: 180000, avgExpenses: 175000, netCashFlow: 5000, dti: 0.88 }
    },
    {
      id: 1005, name: 'Ngozi Ike', initials: 'NI', company: 'Ike Beauty Studio',
      email: 'ngozi@ikebeauty.ng', phone: '+234 806 555 7788',
      amount: 120000, interest: 12000, status: 'new',
      bvn: '22554321098', bankUploaded: true, scoreGenerated: false,
      score: null, band: null, submittedAt: '1 hour ago',
      transactions: [
        { date: 'Mar 2024', desc: 'Studio Revenue', credit: 155000, debit: 0 },
        { date: 'Mar 2024', desc: 'Products Purchase', credit: 0, debit: 38000 },
        { date: 'Feb 2024', desc: 'Studio Revenue', credit: 142000, debit: 0 },
        { date: 'Feb 2024', desc: 'Rent', credit: 0, debit: 30000 },
      ],
      riskBreakdown: { incomeStability: 72, cashFlow: 70, liquidity: 74, expenseConsistency: 76 },
      financials: { avgIncome: 148500, avgExpenses: 68000, netCashFlow: 80500, dti: 0.19 }
    },
  ]);
}

// ─── Format currency ──────────────────────
function naira(n) {
  return '₦' + Number(n||0).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ─── Navigation ───────────────────────────
const go = url => { window.location.href = url; };
const back = () => window.history.back();

// ─── Modals ───────────────────────────────
function showModal(id) { const el=document.getElementById(id); if(el){el.classList.add('open');document.body.style.overflow='hidden';} }
function hideModal(id) { const el=document.getElementById(id); if(el){el.classList.remove('open');document.body.style.overflow='';} }
document.addEventListener('click', e => { if(e.target.classList.contains('overlay')){e.target.classList.remove('open');document.body.style.overflow='';} });

// ─── Password eye toggle ──────────────────
function eyeToggle(id, btn) {
  const el = document.getElementById(id);
  if (!el) return;
  el.type = el.type === 'password' ? 'text' : 'password';
  btn.textContent = el.type === 'password' ? '👁' : '🙈';
}

// ─── OTP auto-focus ───────────────────────
function initOTP() {
  document.querySelectorAll('.otp-box').forEach((box, i, all) => {
    box.addEventListener('input', () => { if(box.value && i < all.length-1) all[i+1].focus(); });
    box.addEventListener('keydown', e => { if(e.key==='Backspace'&&!box.value&&i>0) all[i-1].focus(); });
  });
}

// ─── Countdown timer ─────────────────────
function countdown(elId, secs=45) {
  const el = document.getElementById(elId);
  if (!el) return;
  let t = secs;
  const iv = setInterval(() => {
    t--;
    el.textContent = `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`;
    if (t <= 0) { clearInterval(iv); el.textContent = 'Resend now'; el.style.fontWeight='700'; el.style.cursor='pointer'; }
  }, 1000);
}

// ─── Sidebar toggle (mobile) ─────────────
function toggleNav() { document.querySelector('.sidebar')?.classList.toggle('open'); }

// ─── Active nav ───────────────────────────
function markActive() {
  const file = location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item[href], .bot-item[href]').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === file);
  });
}

// ─── File upload ─────────────────────────
function handleFile(inputId, zoneId, labelId, btnId) {
  const f = document.getElementById(inputId)?.files[0];
  if (!f) return;
  if (f.size > 5*1024*1024) { toast('File must be under 5MB','error'); return; }
  document.getElementById(zoneId)?.classList.add('active');
  const lb = document.getElementById(labelId);
  if (lb) lb.innerHTML = `<strong style="color:var(--green)">✅ ${f.name}</strong><br><small>${(f.size/1024).toFixed(0)} KB</small>`;
  const btn = document.getElementById(btnId);
  if (btn) btn.disabled = false;
}

// ─── Toast ────────────────────────────────
function toast(msg, type='success') {
  document.getElementById('_toast')?.remove();
  const t = document.createElement('div');
  t.id = '_toast';
  const bg = type==='success'?'#065F46':type==='error'?'#991B1B':'#1E3A8A';
  t.style.cssText = `position:fixed;bottom:20px;right:20px;z-index:9999;padding:12px 18px;border-radius:10px;font-size:13px;font-weight:600;font-family:var(--font);color:white;background:${bg};box-shadow:0 8px 24px rgba(0,0,0,0.15);animation:slideUp .3s ease;max-width:300px;`;
  t.textContent = (type==='success'?'✅ ':type==='error'?'❌ ':'ℹ️ ') + msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ─── Animate progress ring ────────────────
function animRing(ringId, pct, color='#2563EB') {
  const ring = document.getElementById(ringId);
  if (!ring) return;
  const circ = 2 * Math.PI * 54;
  ring.style.strokeDasharray = circ;
  ring.style.stroke = color;
  let cur = 0;
  const iv = setInterval(() => {
    cur = Math.min(cur + 1, pct);
    ring.style.strokeDashoffset = circ - (cur/100)*circ;
    if (cur >= pct) clearInterval(iv);
  }, 18);
}

document.addEventListener('DOMContentLoaded', () => { markActive(); initOTP(); });
