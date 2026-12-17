(() => {
  const menuButton = document.querySelector('#mobileMenuButton');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.querySelector('span').textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.querySelector('span').textContent = '☰';
    }));
  }
  if (nav) {
    const currentPage = location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('a').forEach(link => {
      const target = link.getAttribute('href');
      if (target === currentPage) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }
  const privateSalaryAccess = document.getElementById('privateSalaryAccess');
  if (privateSalaryAccess) {
    fetch('/api/auth/session', { method: 'GET', credentials: 'same-origin', cache: 'no-store' })
      .then(response => response.ok ? response.json() : null)
      .then(result => {
        if (result && result.authenticated === true) privateSalaryAccess.style.display = 'inline-flex';
      })
      .catch(() => {});
  }
  const activityList = document.getElementById('githubActivityList');
  if (activityList) {
    const labels = {
      PushEvent: 'Pushed code',
      PullRequestEvent: 'Worked on a pull request',
      IssuesEvent: 'Updated an issue',
      CreateEvent: 'Created a branch or repository',
      ReleaseEvent: 'Published a release',
      ForkEvent: 'Forked a repository',
      WatchEvent: 'Starred a repository'
    };
    fetch('https://api.github.com/users/Zenthrox/events/public?per_page=5', {
      headers: { Accept: 'application/vnd.github+json' }
    }).then(response => {
      if (!response.ok) throw new Error('GitHub activity is temporarily unavailable.');
      return response.json();
    }).then(events => {
      activityList.replaceChildren();
      const visible = events.filter(event => labels[event.type]).slice(0, 4);
      if (!visible.length) throw new Error('No recent public activity to display yet.');
      visible.forEach(event => {
        const item = document.createElement('article');
        const title = document.createElement('strong');
        const repoName = document.createElement('span');
        const time = document.createElement('time');
        title.textContent = labels[event.type];
        repoName.textContent = event.repo?.name || 'GitHub repository';
        time.textContent = new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(event.created_at));
        time.dateTime = event.created_at;
        item.append(title, repoName, time);
        activityList.append(item);
      });
    }).catch(() => {
      activityList.innerHTML = '<p class="activity-fallback">Recent public activity could not be loaded. Visit the GitHub profile for repositories and updates.</p>';
    });
  }
  const themeButton = document.querySelector('#themeToggle');
  const readTheme = () => {
    try { return localStorage.getItem('gabriel-site-theme'); } catch { return null; }
  };
  const preferredTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const applyTheme = theme => {
    const selected = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = selected;
    document.body.dataset.theme = selected;
    document.documentElement.style.colorScheme = selected;
    const button = document.querySelector('#themeToggle');
    if (button) {
      button.textContent = selected === 'dark' ? '☀' : '☾';
      button.setAttribute('aria-label', selected === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      button.setAttribute('aria-pressed', String(selected === 'dark'));
      button.title = selected === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', selected === 'dark' ? '#101613' : '#f2f1eb');
  };
  const savedTheme = readTheme();
  applyTheme(savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : preferredTheme);
  // Delegate the click so the control still works if page markup is adjusted later.
  document.addEventListener('click', event => {
    const button = event.target.closest('#themeToggle');
    if (!button) return;
    event.preventDefault();
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    try { localStorage.setItem('gabriel-site-theme', nextTheme); } catch {}
  });
  const filters = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('[data-category]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.classList.toggle('active', item === button));
    const filter = button.dataset.filter;
    cards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
  }));
  const tracker = document.querySelector('#salaryForm');
  if (!tracker) return;
  const money = value => 'GH¢ ' + Number(value).toLocaleString('en-GH', {minimumFractionDigits:2, maximumFractionDigits:2});
  const keyFor = date => [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  const safeRead = key => { try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch { return {}; } };
  const attendanceKey = 'work-tracker-attendance';
  const attendance = safeRead(attendanceKey);
  const settingIds = ['dailyRate','ssnitRate','hoursPerShift'];
  settingIds.forEach(id => {
    const input = document.getElementById(id), saved = localStorage.getItem('work-tracker-'+id);
    if (saved !== null) input.value = saved;
    input.addEventListener('input', () => { localStorage.setItem('work-tracker-'+id,input.value); render(); });
  });
  const monthInput = document.getElementById('trackerMonth'), now = new Date();
  monthInput.value = localStorage.getItem('work-tracker-month') || [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0')].join('-');
  monthInput.addEventListener('change', () => { localStorage.setItem('work-tracker-month',monthInput.value); render(); });
  function settings() {
    const val=(id,fallback)=>{const n=Number(document.getElementById(id).value);return Number.isFinite(n)&&n>=0?n:fallback;};
    return {rate:val('dailyRate',97),ssnit:Math.min(100,val('ssnitRate',5.5)),hours:val('hoursPerShift',8)};
  }
  function monthSummary(year,monthIndex) {
    const s=settings(), today=new Date(); today.setHours(0,0,0,0);
    let worked=0,absent=0,elapsed=0;
    const days=new Date(year,monthIndex+1,0).getDate();
    for(let d=1;d<=days;d++){const date=new Date(year,monthIndex,d);if(date>today)continue;elapsed++;const status=attendance[keyFor(date)]?.status;if(status==='Worked')worked++;if(status==='Absent')absent++;}
    const gross=worked*s.rate, deduction=gross*s.ssnit/100;
    return {worked,absent,notWorked:Math.max(0,elapsed-worked),hours:worked*s.hours,gross,deduction,net:gross-deduction};
  }
  function render() {
    if(!monthInput.value)return;
    const [year,month]=monthInput.value.split('-').map(Number), mi=month-1, summary=monthSummary(year,mi);
    const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
    set('attendanceMonthLabel',new Intl.DateTimeFormat('en-GH',{month:'long',year:'numeric'}).format(new Date(year,mi,1)));
    set('workedDays',summary.worked);set('notWorkedDays',summary.notWorked);set('absentDays',summary.absent);set('workedHours',summary.hours);
    set('grossPay',money(summary.gross));set('ssnitDeduction',money(summary.deduction));set('netPay',money(summary.net));set('totalNetPay',money(summary.net));
    const pct=summary.gross?summary.net/summary.gross*100:0;
    document.getElementById('netBar').style.width=pct+'%';document.getElementById('deductionBar').style.width=(100-pct)+'%';
    const list=document.getElementById('attendanceList');list.replaceChildren();
    const today=new Date();today.setHours(0,0,0,0);
    for(let d=1;d<=new Date(year,mi+1,0).getDate();d++){
      const date=new Date(year,mi,d),key=keyFor(date),record=attendance[key]||{},future=date>today;
      const row=document.createElement('div');row.className='attendance-row'+(future?' is-future':'');
      const dateLabel=document.createElement('span');dateLabel.textContent=new Intl.DateTimeFormat('en-GH',{day:'2-digit',month:'short'}).format(date);row.append(dateLabel);
      const makeSelect=(field,options,label)=>{const el=document.createElement('select');el.setAttribute('aria-label',label);el.dataset.field=field;el.disabled=future;options.forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;el.append(o);});el.value=record[field]||'';return el;};
      const status=makeSelect('status',[['','No log'],['Worked','Worked'],['Absent','Absent'],['Off','Off']], 'Status for '+key);
      const shift=makeSelect('shift',[['','-'],['Morning','Morning'],['Afternoon','Afternoon'],['Night','Night']], 'Shift for '+key);
      const note=document.createElement('input');note.type='text';note.placeholder='Note';note.value=record.note||'';note.dataset.field='note';note.setAttribute('aria-label','Note for '+key);note.disabled=future;
      [status,shift,note].forEach(control=>{control.addEventListener(control===note?'input':'change',()=>{attendance[key]=attendance[key]||{};attendance[key][control.dataset.field]=control.value;localStorage.setItem(attendanceKey,JSON.stringify(attendance));if(control!==note)render();});});
      row.append(status,shift,note);list.append(row);
    }
    const rows=document.getElementById('monthlySummaryRows');rows.replaceChildren();
    for(let offset=-11;offset<=0;offset++){const date=new Date(year,mi+offset,1),s=monthSummary(date.getFullYear(),date.getMonth()),tr=document.createElement('tr');
      [new Intl.DateTimeFormat('en-GH',{month:'short',year:'numeric'}).format(date),s.worked,s.notWorked,s.absent,money(s.gross),money(s.deduction),money(s.net)].forEach(value=>{const td=document.createElement('td');td.textContent=value;tr.append(td);});rows.append(tr);}
  }
  render();
})();