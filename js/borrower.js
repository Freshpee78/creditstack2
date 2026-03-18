// Borrower sidebar + mobile nav renderer
function bSidebar(active) {
  const b = DB.get('borrower') || {};
  const ini = (b.name||'?').split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
  return `
  <div class="sidebar-top">
    <a href="../index.html" class="brand">
      <div class="brand-mark">CS</div>
      <div><div class="brand-name">CrediStack</div><div class="brand-sub">Borrower</div></div>
    </a>
  </div>
  <div class="nav-wrap">
    <div class="nav-group">
      <div class="nav-group-label">Overview</div>
      <a href="dashboard.html" class="nav-item${active==='dashboard'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>Dashboard
      </a>
      <a href="apply.html" class="nav-item${active==='apply'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>Apply for Loan
      </a>
      <a href="transactions.html" class="nav-item${active==='transactions'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>Transactions
      </a>
      <a href="repayment.html" class="nav-item${active==='repayment'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>Repayment
      </a>
    </div>
    <div class="nav-group">
      <div class="nav-group-label">Account</div>
      <a href="profile.html" class="nav-item${active==='profile'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>My Profile
      </a>
      <a href="security.html" class="nav-item${active==='security'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>Security
      </a>
    </div>
  </div>
  <div class="sidebar-foot">
    <div class="user-tile" onclick="go('profile.html')">
      <div class="ava ava-blue">${ini}</div>
      <div><div class="u-name">${b.name||'User'}</div><div class="u-role">Borrower Account</div></div>
    </div>
    <a href="login.html" onclick="DB.del('b_auth')" class="signout-btn">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>Sign Out
    </a>
  </div>`;
}

function bMobileNav(active) {
  return `<div class="bot-nav-inner">
    <a href="dashboard.html" class="bot-item${active==='dashboard'?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>Home</a>
    <a href="apply.html" class="bot-item${active==='apply'?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>Loan</a>
    <a href="transactions.html" class="bot-item${active==='transactions'?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>History</a>
    <a href="profile.html" class="bot-item${active==='profile'?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>Profile</a>
  </div>`;
}

function bGuard() { if (!DB.get('b_auth')) { go('login.html'); return false; } return true; }
