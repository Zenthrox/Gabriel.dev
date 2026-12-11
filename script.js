const filterTabs = document.querySelectorAll('.filter-tab');
const projectCards = document.querySelectorAll('.project-card');
const themeToggle = document.querySelector('#themeToggle');
const modal = document.querySelector('#projectModal');
const modalClose = document.querySelector('#modalClose');
const mobileMenuButton = document.querySelector('#mobileMenuButton');

const projectDetails = {
  stusil: {
    type: 'Technical leadership / Case study 01',
    title: 'Stusil',
    description: 'Led remote teammates through product work, shared design and development support, and helped turn student ideas into competitions and working platforms.',
    role: 'Technical lead',
    outcome: 'Dec 2025 – Aug 2026',
    tags: ['Leadership', 'Next.js', 'Supabase']
  },
  vcrypt: {
    type: 'Fintech frontend / Case study 02',
    title: 'Vcrypt Finance',
    description: 'Built a responsive fintech journal and trading interface that presents products, services, and information clearly across devices.',
    role: 'Frontend developer',
    outcome: 'Feb 2024 – Nov 2025',
    tags: ['Frontend', 'JavaScript', 'UI']
  },
  commerce: {
    type: 'Freelance commerce / Case study 03',
    title: 'Ghanaian Online Stores',
    description: 'Built small business storefronts with collections, product management, responsive layouts, and practical payment and contact flows.',
    role: 'Freelance web developer',
    outcome: '2023 – present',
    tags: ['Next.js', 'WordPress', 'Commerce']
  },
  tickets: {
    type: 'Product operations / Case study 04',
    title: 'Tickets Empire',
    description: 'Led pricing and listing work, kept inventory information clear, and improved how event offerings were presented to customers.',
    role: 'Team lead',
    outcome: 'Feb – May 2024',
    tags: ['Listings', 'Pricing', 'Operations']
  }
};

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((item) => item.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;

    projectCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.style.display = matches ? '' : 'none';
    });
  });
});

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀' : '◐';
  });
}

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.main-nav a').forEach((item) => item.classList.remove('active'));
    if (link.hash) link.classList.add('active');
    document.body.classList.remove('menu-open');
    if (mobileMenuButton) mobileMenuButton.setAttribute('aria-expanded', 'false');
  });
});

function openProject(projectId) {
  const project = projectDetails[projectId];
  if (!project || !modal || !modalClose) return;
  document.querySelector('#modalType').textContent = project.type;
  document.querySelector('#modalTitle').textContent = project.title;
  document.querySelector('#modalDescription').textContent = project.description;
  document.querySelector('#modalRole').textContent = project.role;
  document.querySelector('#modalOutcome').textContent = project.outcome;
  document.querySelector('#modalTags').innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join('');
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modalClose.focus();
}

function closeProject() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

projectCards.forEach((card) => {
  card.querySelector('.round-arrow').addEventListener('click', (event) => {
    event.preventDefault();
    openProject(card.dataset.project);
  });
});

if (modalClose) modalClose.addEventListener('click', closeProject);
if (modal) modal.addEventListener('click', (event) => {
  if (event.target === modal) closeProject();
});
const dashboardNet = document.querySelector('#dashboardNet');
if (dashboardNet) {
  const attendance = JSON.parse(localStorage.getItem('work-tracker-attendance') || '{}');
  const dailyRate = Number(localStorage.getItem('work-tracker-dailyRate')) || 97;
  const ssnitRate = Number(localStorage.getItem('work-tracker-ssnitRate')) || 5.5;
  const monthValue = localStorage.getItem('work-tracker-month');
  const now = new Date();
  const [year, month] = (monthValue || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`).split('-').map(Number);
  let worked = 0;
  const lastDay = new Date(year, month, 0).getDate();
  for (let day = 1; day <= lastDay; day += 1) {
    const date = new Date(year, month - 1, day);
    if (date <= now) {
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      if (attendance[key]?.status === 'Worked') worked += 1;
    }
  }
  const gross = worked * dailyRate;
  const net = gross - (gross * ssnitRate / 100);
  dashboardNet.textContent = `GH¢ ${net.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal?.classList.contains('is-open')) closeProject();
});

if (mobileMenuButton) {
  mobileMenuButton.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('menu-open');
    mobileMenuButton.setAttribute('aria-expanded', String(isOpen));
  });
}

const trackerForm = document.querySelector('#salaryForm');

function formatGhanaCedi(amount) {
  return `GH¢ ${amount.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function toLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTrackerSettings() {
  return {
    dailyRate: Math.max(0, Number(document.querySelector('#dailyRate')?.value) || 97),
    ssnitRate: Math.min(100, Math.max(0, Number(document.querySelector('#ssnitRate')?.value) || 5.5)),
    hoursPerShift: Math.max(0, Number(document.querySelector('#hoursPerShift')?.value) || 8)
  };
}

function getAttendanceData() {
  try { return JSON.parse(localStorage.getItem('work-tracker-attendance') || '{}'); }
  catch { return {}; }
}

function saveAttendanceData(data) {
  localStorage.setItem('work-tracker-attendance', JSON.stringify(data));
}

function getMonthDates(year, monthIndex) {
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  return Array.from({ length: lastDay }, (_, index) => new Date(year, monthIndex, index + 1));
}

function calculateMonth(year, monthIndex) {
  const settings = getTrackerSettings();
  const attendance = getAttendanceData();
  const dates = getMonthDates(year, monthIndex);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let worked = 0;
  let absent = 0;
  let elapsed = 0;

  dates.forEach((date) => {
    if (date > today) return;
    elapsed += 1;
    const record = attendance[toLocalDateKey(date)];
    if (record?.status === 'Worked') worked += 1;
    if (record?.status === 'Absent') absent += 1;
  });

  const gross = worked * settings.dailyRate;
  const ssnit = gross * (settings.ssnitRate / 100);
  const net = gross - ssnit;

  return {
    worked,
    absent,
    notWorked: Math.max(0, elapsed - worked),
    hours: worked * settings.hoursPerShift,
    gross,
    ssnit,
    net
  };
}

function renderTracker() {
  const monthInput = document.querySelector('#trackerMonth');
  if (!monthInput?.value) return;

  const [year, month] = monthInput.value.split('-').map(Number);
  const monthIndex = month - 1;
  const summary = calculateMonth(year, monthIndex);
  const attendance = getAttendanceData();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  document.querySelector('#attendanceMonthLabel').textContent = new Intl.DateTimeFormat('en-GH', { month: 'long', year: 'numeric' }).format(new Date(year, monthIndex, 1));
  document.querySelector('#workedDays').textContent = summary.worked;
  document.querySelector('#notWorkedDays').textContent = summary.notWorked;
  document.querySelector('#absentDays').textContent = summary.absent;
  document.querySelector('#workedHours').textContent = summary.hours;
  document.querySelector('#grossPay').textContent = formatGhanaCedi(summary.gross);
  document.querySelector('#ssnitDeduction').textContent = formatGhanaCedi(summary.ssnit);
  document.querySelector('#netPay').textContent = formatGhanaCedi(summary.net);
  document.querySelector('#totalNetPay').textContent = formatGhanaCedi(summary.net);

  const netPercent = summary.gross > 0 ? (summary.net / summary.gross) * 100 : 0;
  document.querySelector('#netBar').style.width = `${netPercent}%`;
  document.querySelector('#deductionBar').style.width = `${Math.max(0, 100 - netPercent)}%`;

  const list = document.querySelector('#attendanceList');
  list.innerHTML = '';

  getMonthDates(year, monthIndex).forEach((date) => {
    const key = toLocalDateKey(date);
    const record = attendance[key] || {};
    const future = date > today;
    const row = document.createElement('div');
    row.className = `attendance-row${future ? ' is-future' : ''}`;
    row.innerHTML = `
      <span>${new Intl.DateTimeFormat('en-GH', { day: '2-digit', month: 'short' }).format(date)}</span>
      <select aria-label="Status for ${key}" data-field="status" ${future ? 'disabled' : ''}>
        <option value="">No log</option>
        <option value="Worked"${record.status === 'Worked' ? ' selected' : ''}>Worked</option>
        <option value="Absent"${record.status === 'Absent' ? ' selected' : ''}>Absent</option>
        <option value="Off"${record.status === 'Off' ? ' selected' : ''}>Off</option>
      </select>
      <select aria-label="Shift for ${key}" data-field="shift" ${future ? 'disabled' : ''}>
        <option value="">-</option>
        <option value="Morning"${record.shift === 'Morning' ? ' selected' : ''}>Morning</option>
        <option value="Afternoon"${record.shift === 'Afternoon' ? ' selected' : ''}>Afternoon</option>
        <option value="Night"${record.shift === 'Night' ? ' selected' : ''}>Night</option>
      </select>
      <input aria-label="Note for ${key}" data-field="note" value="${(record.note || '').replace(/"/g, '&quot;')}" placeholder="Note" ${future ? 'disabled' : ''}>`;

    row.querySelectorAll('[data-field]').forEach((control) => {
      control.addEventListener('change', () => {
        const current = attendance[key] || {};
        current[control.dataset.field] = control.value;
        attendance[key] = current;
        saveAttendanceData(attendance);
        renderTracker();
      });
      if (control.dataset.field === 'note') {
        control.addEventListener('input', () => {
          const current = attendance[key] || {};
          current.note = control.value;
          attendance[key] = current;
          saveAttendanceData(attendance);
        });
      }
    });

    list.appendChild(row);
  });

  renderMonthlySummary(year, monthIndex);
}

function renderMonthlySummary(year, monthIndex) {
  const selectedStart = new Date(year, monthIndex, 1);
  const rows = document.querySelector('#monthlySummaryRows');
  rows.innerHTML = '';

  for (let offset = -11; offset <= 0; offset += 1) {
    const date = new Date(selectedStart.getFullYear(), selectedStart.getMonth() + offset, 1);
    const summary = calculateMonth(date.getFullYear(), date.getMonth());
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${new Intl.DateTimeFormat('en-GH', { month: 'short', year: 'numeric' }).format(date)}</td>
      <td>${summary.worked}</td><td>${summary.notWorked}</td><td>${summary.absent}</td>
      <td>${formatGhanaCedi(summary.gross)}</td><td>${formatGhanaCedi(summary.ssnit)}</td><td>${formatGhanaCedi(summary.net)}</td>`;
    rows.appendChild(row);
  }
}

if (trackerForm) {
  const settingIds = ['dailyRate', 'ssnitRate', 'hoursPerShift'];
  settingIds.forEach((id) => {
    const input = document.querySelector(`#${id}`);
    const saved = localStorage.getItem(`work-tracker-${id}`);
    if (saved !== null) input.value = saved;
    input.addEventListener('input', () => {
      localStorage.setItem(`work-tracker-${id}`, input.value);
      renderTracker();
    });
  });

  const monthInput = document.querySelector('#trackerMonth');
  const savedMonth = localStorage.getItem('work-tracker-month');
  const today = new Date();
  monthInput.value = savedMonth || `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  monthInput.addEventListener('change', () => {
    localStorage.setItem('work-tracker-month', monthInput.value);
    renderTracker();
  });

  renderTracker();
}
