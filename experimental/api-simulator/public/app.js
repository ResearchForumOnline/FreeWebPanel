'use strict';
const token = document.querySelector('meta[name="session-token"]').content;
const status = document.querySelector('#message');
const ui = id => document.getElementById(id);
let currentState = {accounts: [], sites: [], databases: [], jobs: []};

async function request(path, data) {
  const options = {headers: {'X-Session-Token': token}};
  if (data) { options.method = 'POST'; options.headers['Content-Type'] = 'application/json'; options.body = JSON.stringify(data); }
  const response = await fetch(path, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'request_failed');
  return result;
}
function fill(select, rows, placeholder, getLabel) {
  const old = select.value;
  select.replaceChildren();
  const empty = document.createElement('option'); empty.value = ''; empty.textContent = placeholder; select.append(empty);
  for (const row of rows) {
    const option = document.createElement('option'); option.value = row.id; option.textContent = getLabel(row); select.append(option);
  }
  if (rows.some(row => row.id === old)) select.value = old;
}
function refreshSiteOptions() {
  const accountId = ui('database-account').value;
  fill(ui('database-site'), currentState.sites.filter(site => site.accountId === accountId), 'Select a website', site => site.name + ' · ' + site.primaryDomain);
}
function render(state) {
  currentState = state;
  for (const [key, id] of [['accounts','account-count'],['sites','site-count'],['databases','database-count'],['jobs','job-count']]) ui(id).textContent = state[key].length;
  fill(ui('site-account'), state.accounts, 'Select an account', account => account.name);
  fill(ui('database-account'), state.accounts, 'Select an account', account => account.name);
  refreshSiteOptions();
  const activity = ui('activity-list'); activity.replaceChildren();
  const jobs = [...state.jobs].reverse().slice(0, 12);
  if (!jobs.length) { const li = document.createElement('li'); li.textContent = 'No activity yet.'; activity.append(li); }
  for (const job of jobs) { const li = document.createElement('li'); li.textContent = job.summary + ' (' + job.status + ')'; activity.append(li); }
}
async function update() { render(await request('/api/state')); }
ui('database-account').addEventListener('change', refreshSiteOptions);
for (const [id,path,success] of [
  ['account-form','/api/accounts','Account added to the simulation.'],
  ['site-form','/api/sites','Website request queued in the simulation.'],
  ['database-form','/api/databases','Database request queued in the simulation.']
]) {
  const form = ui(id);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button'); button.disabled = true;
    try {
      await request(path, Object.fromEntries(new FormData(form)));
      form.reset(); await update(); status.textContent = success;
    } catch (error) { status.textContent = 'Unable to complete request: ' + error.message.replaceAll('_',' '); }
    finally { button.disabled = false; }
  });
}
update().catch(() => { status.textContent = 'Unable to connect to the local simulation.'; });
