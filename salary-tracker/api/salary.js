const SUPABASE_URL = 'https://maevmgueqwwgbgizphlz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Ax5XFpz7Rq8bdE9XqLZ7WQ_ewGxIwLa';
const ADMIN_EMAIL = 'gabrielasante.org@gmail.com';

const trackerHtml = String.raw`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Private attendance and monthly pay estimate utility."><title>Private Work & Salary Utility</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="styles.css?v=portfolio3"><style>
.backup-tools{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:18px 0 24px;padding:14px;border:1px solid var(--line,#e6e4df);border-radius:12px}
.backup-tools button{cursor:pointer}
#backupStatus{flex-basis:100%;font-size:12px;line-height:1.5;color:var(--muted,#70756f)}
</style></head>
<body><div class="app-shell"><aside class="sidebar"><a class="brand" href="https://gabriel-dev-git-fix-theme-switch-zenthrox-labs.vercel.app"><span class="brand-mark">GA</span><span>gabriel<span class="brand-dot">.</span>dev</span></a><div class="sidebar-label">Utility</div><nav class="main-nav" aria-label="Utility navigation"><a class="nav-item" href="https://gabriel-dev-git-fix-theme-switch-zenthrox-labs.vercel.app"><span class="nav-icon">↖</span> Back to portfolio</a></nav><div class="sidebar-footer"><div class="mini-avatar">GA</div><div><strong>Work tracker</strong><span>Private utility</span></div><span class="status-dot"></span></div></aside>
<main class="main-content"><header class="topbar"><div class="breadcrumb"><span>Utility</span><b>/</b><strong>Work & salary tracker</strong></div><div class="topbar-actions"><span class="live-badge"><span class="status-dot"></span> Stored in this browser</span><button class="contact-button" id="logoutButton" type="button">Sign out</button><button class="icon-button" type="button" aria-label="Toggle theme" id="themeToggle">◐</button><a class="contact-button" href="https://gabriel-dev-git-fix-theme-switch-zenthrox-labs.vercel.app">Back to portfolio ↗</a></div></header>
<section class="content-wrap"><section class="salary-panel" id="salary"><div class="salary-heading"><div><span class="section-kicker">Private utility / Attendance & pay</span><h2>Work days and<br><em>monthly pay.</em></h2></div><div class="salary-period"><span>Calculation basis</span><strong>GHS / Worked day</strong></div></div>
<div class="tracker-settings" id="salaryForm"><div class="salary-field"><label for="dailyRate">Daily rate</label><div class="currency-input"><span>GH¢</span><input id="dailyRate" type="number" min="0" step="0.01" value="97" inputmode="decimal"></div></div><div class="salary-field"><label for="ssnitRate">SSNIT employee rate</label><div class="currency-input"><span>%</span><input id="ssnitRate" type="number" min="0" max="100" step="0.1" value="5.5" inputmode="decimal"></div></div><div class="salary-field"><label for="hoursPerShift">Hours per shift</label><div class="currency-input"><span>HRS</span><input id="hoursPerShift" type="number" min="0" step="0.5" value="8" inputmode="decimal"></div></div><div class="salary-field"><label for="trackerMonth">Tracker month</label><div class="month-input"><input id="trackerMonth" type="month"></div></div></div>
<div class="backup-tools" aria-label="Attendance data backup">
  <button class="contact-button" id="exportBackup" type="button">Download data backup ↓</button>
  <button class="contact-button" id="importBackupButton" type="button">Import backup ↑</button>
  <input id="importBackupFile" type="file" accept="application/json,.json" hidden>
  <span id="backupStatus" role="status" aria-live="polite">Back up your attendance before changing devices or browsers.</span>
</div><div class="salary-workspace tracker-workspace"><div class="attendance-panel"><div class="attendance-heading"><div><span class="summary-label">Attendance log</span><strong id="attendanceMonthLabel">This month</strong></div><span class="attendance-live"><i></i> Live</span></div><div class="attendance-table-head"><span>Date</span><span>Status</span><span>Shift</span><span>Note</span></div><div class="attendance-list" id="attendanceList"></div></div>
<aside class="salary-summary tracker-summary" aria-live="polite"><div class="summary-label">Monthly estimate</div><div class="net-pay" id="netPay">GH¢ 0.00</div><div class="summary-bar" aria-hidden="true"><span id="netBar"></span><i id="deductionBar"></i></div><div class="summary-legend"><span><i class="legend-net"></i> Net pay</span><span><i class="legend-deductions"></i> SSNIT</span></div><dl class="salary-breakdown"><div><dt>Days worked</dt><dd id="workedDays">0</dd></div><div><dt>Days not worked</dt><dd id="notWorkedDays">0</dd></div><div><dt>Marked absent</dt><dd id="absentDays">0</dd></div><div><dt>Hours worked</dt><dd id="workedHours">0</dd></div><div><dt>Gross pay</dt><dd id="grossPay">GH¢ 0.00</dd></div><div><dt>SSNIT deduction</dt><dd id="ssnitDeduction">GH¢ 0.00</dd></div><div class="breakdown-total"><dt>Net pay</dt><dd id="totalNetPay">GH¢ 0.00</dd></div></dl><p class="salary-note">Estimate only: worked days × daily rate, less the configured SSNIT percentage. PAYE and Tier 2 are not included. Confirm payroll deductions with your employer.</p></aside></div>
<div class="monthly-summary"><div class="attendance-heading"><div><span class="summary-label">Monthly summary</span><strong>Rolling 12 months</strong></div></div><div class="monthly-table-wrap"><table><thead><tr><th>Month</th><th>Worked</th><th>Not worked</th><th>Absent</th><th>Gross</th><th>SSNIT</th><th>Net</th></tr></thead><tbody id="monthlySummaryRows"></tbody></table></div></div></section><footer><span>© 2026 Gabriel Asante</span><span>Attendance data stays in this browser</span><a href="https://gabriel-dev-git-fix-theme-switch-zenthrox-labs.vercel.app">Back to portfolio ↑</a></footer></section></main></div><script src="script.js?v=theme2"></script><script src="auth.js?v=idle30"></script></body></html>`;

function redirectToLogin(res) {
  res.statusCode = 302;
  res.setHeader('Location', '/admin-login.html?next=salary');
  return res.end();
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Vary', 'Cookie');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end();
  }

  const match = (req.headers.cookie || '').match(/(?:^|;\s*)salary_admin_session=([^;]+)/);
  if (!match) return redirectToLogin(res);

  let token;
  try {
    token = decodeURIComponent(match[1]);
  } catch {
    return redirectToLogin(res);
  }

  try {
    const response = await fetch(SUPABASE_URL + '/auth/v1/user', {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: 'Bearer ' + token
      },
      cache: 'no-store'
    });

    if (!response.ok) return redirectToLogin(res);

    const user = await response.json();
    if (!user.email || user.email.toLowerCase() !== ADMIN_EMAIL) {
      return redirectToLogin(res);
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(trackerHtml);
  } catch {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(503).send('Unable to verify your administrator session right now. Please try again.');
  }
};
