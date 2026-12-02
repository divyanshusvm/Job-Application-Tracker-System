const form = document.getElementById('applicationForm');
const rows = document.getElementById('applicationRows');
const filter = document.getElementById('filter');
const empty = document.getElementById('empty');

const today = new Date().toISOString().slice(0, 10);
let applications = JSON.parse(localStorage.getItem('applications') || 'null') || [
  {company:'Example Analytics', role:'Junior Data Analyst', date:today, status:'Applied'},
  {company:'Sample Tech', role:'Web Developer Intern', date:today, status:'Interview'}
];

function save() {
  localStorage.setItem('applications', JSON.stringify(applications));
}

function updateStats() {
  document.getElementById('total').textContent = applications.length;
  document.getElementById('interviews').textContent = applications.filter(a => a.status === 'Interview').length;
  document.getElementById('offers').textContent = applications.filter(a => a.status === 'Offer').length;
}

function render() {
  const selected = filter.value;
  const visible = applications.filter(a => selected === 'All' || a.status === selected);
  rows.innerHTML = '';

  visible.forEach(app => {
    const tr = document.createElement('tr');
    [app.company, app.role, app.date].forEach(value => {
      const td = document.createElement('td'); td.textContent = value; tr.appendChild(td);
    });

    const statusCell = document.createElement('td');
    const badge = document.createElement('span'); badge.className = 'status'; badge.textContent = app.status;
    statusCell.appendChild(badge); tr.appendChild(statusCell);
    
    const actionCell = document.createElement('td');
    const remove = document.createElement('button'); remove.textContent = 'Remove'; remove.className = 'remove';
    remove.addEventListener('click', () => {
      applications = applications.filter(item => item !== app); save(); render();
    });

    actionCell.appendChild(remove); tr.appendChild(actionCell); rows.appendChild(tr);
  });
  empty.style.display = visible.length ? 'none' : 'block';
  updateStats();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  applications.push({
    company: document.getElementById('company').value.trim(),
    role: document.getElementById('role').value.trim(),
    date: document.getElementById('date').value,
    status: document.getElementById('status').value
  });
  save(); form.reset(); render();
});

filter.addEventListener('change', render);
save();
render();
