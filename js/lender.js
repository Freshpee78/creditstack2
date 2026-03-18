// Lender sidebar renderer
function lSidebar(active) {
  const apps = DB.get('lender_apps') || [];
  const newCount = apps.filter(a => a.status === 'new').length;
  return `
  <div class="sidebar-top">
    <a href="../index.html" class="brand">
      <div class="brand-mark">CS</div>
      <div><div class="brand-name">CrediStack</div><div class="brand-sub">Lender Portal</div></div>
    </a>
  </div>
  <div class="nav-wrap">
    <div class="nav-group">
      <div class="nav-group-label">Overview</div>
      <a href="dashboard.html" class="nav-item${active==='dashboard'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>Dashboard
      </a>
    </div>
    <div class="nav-group">
      <div class="nav-group-label">Applications</div>
      <a href="applications.html" class="nav-item${active==='applications'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/></svg>All Applications
        ${newCount > 0 ? `<span class="nav-pill">${newCount}</span>` : ''}
      </a>
      <a href="approved.html" class="nav-item${active==='approved'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>Approved
      </a>
      <a href="rejected.html" class="nav-item${active==='rejected'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>Rejected
      </a>
    </div>
    <div class="nav-group">
      <div class="nav-group-label">Account</div>
      <a href="settings.html" class="nav-item${active==='settings'?' active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>Settings
      </a>
    </div>
  </div>
  <div class="sidebar-foot">
    <div class="user-tile">
      <div class="ava ava-green">LA</div>
      <div><div class="u-name">Lender Admin</div><div class="u-role">Organisation Account</div></div>
    </div>
    <a href="login.html" onclick="DB.del('l_auth')" class="signout-btn">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>Sign Out
    </a>
  </div>`;
}

function lMobileNav(active) {
  return `<div class="bot-nav-inner">
    <a href="dashboard.html" class="bot-item${active==='dashboard'?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>Home</a>
    <a href="applications.html" class="bot-item${active==='applications'?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>Apps</a>
    <a href="approved.html" class="bot-item${active==='approved'?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>Approved</a>
    <a href="settings.html" class="bot-item${active==='settings'?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/></svg>Settings</a>
  </div>`;
}

function lGuard() { if (!DB.get('l_auth')) { go('login.html'); return false; } initLender(); return true; }
