// Home Ledger — pages and controls. One clear job: what the visitor sees and clicks.
'use strict';

const app = document.getElementById('app');

function verdict(t) {
  const needPct = t.needs / state.income * 100;
  if (t.saves < 0) return 'You spend more than you earn by ' + money(-t.saves) + ' a month. Cut a want or a need first — the list below is sorted by size.';
  if (needPct > 50) return 'Needs take ' + needPct.toFixed(0) + '% of pay — over the 50% target, mostly rent. Savings still work because wants are kept small.';
  return 'On track: needs under 50%, savings at ' + (t.saves / state.income * 100).toFixed(0) + '% of pay.';
}

function pageDashboard() {
  const t = totals();
  const cats = byCategory();
  return '<section class="hero"><p class="kicker">HOUSEHOLD BUDGET · MONTHLY</p>'
    + '<h1>Home Ledger</h1><p class="lede">A working budget for ' + esc(SAMPLE.household) + '. Change any number — every total, chart and verdict updates at once. Your edits stay in this browser.</p></section>'
    + '<section><div class="cards">'
    + '<article class="card"><p class="card-label">Take-home pay</p><p class="card-value">' + money(state.income) + '</p><p class="card-note">per month</p></article>'
    + '<article class="card"><p class="card-label">Planned spending</p><p class="card-value">' + money(t.spent) + '</p><p class="card-note">' + money(t.needs) + ' needs · ' + money(t.wants) + ' wants</p></article>'
    + '<article class="card"><p class="card-label">Left to save</p><p class="card-value">' + money(t.saves) + '</p><p class="card-note">' + (t.saves / state.income * 100).toFixed(1) + '% of pay</p></article>'
    + '</div><p class="verdict">' + esc(verdict(t)) + '</p></section>'
    + '<section><h2>Where the money goes</h2>' + shareBars(cats)
    + '<p class="chart-note">Monthly spending by category, from the expense list on the Budget page.</p></section>'
    + '<section><h2>Your split</h2>' + splitDonut(t.needs, t.wants, Math.max(0, t.saves))
    + '<p><a class="btn" href="#/budget">Plan the budget →</a> <a class="btn" href="#/goals">Track savings goals →</a></p></section>';
}

function pageBudget() {
  const t = totals();
  const rows = state.expenses.slice().sort((a, b) => b.amount - a.amount).map((e) =>
    '<tr><td>' + esc(e.label) + '</td><td>' + esc(e.category) + '</td><td>' + (e.kind === 'need' ? 'Need' : 'Want') + '</td>'
    + '<td class="num">' + money(e.amount) + '</td>'
    + '<td><button data-del="' + e.id + '">Remove</button></td></tr>'
  ).join('');
  return '<section><p class="kicker">PLAN · 50 / 30 / 20</p><h1>Plan the budget</h1>'
    + '<p class="lede">The 50/30/20 rule: about 50% of take-home pay to needs, 30% to wants, 20% to savings. The bars show this household against those targets.</p></section>'
    + '<section><label class="income-line">Monthly take-home pay: $<input id="income" type="number" min="0" step="10" value="' + state.income + '"> <button id="save-income">Update</button></label></section>'
    + '<section>' + ruleBar('Needs', t.needs / state.income * 100, RULE_TARGETS.need)
    + ruleBar('Wants', t.wants / state.income * 100, RULE_TARGETS.want)
    + ruleBar('Savings', Math.max(0, t.saves) / state.income * 100, RULE_TARGETS.save, true) + '</section>'
    + '<section><h2>Expenses</h2><table class="figures"><thead><tr><th>What</th><th>Category</th><th>Kind</th><th>Amount / mo</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>'
    + '<p class="chart-note">Total ' + money(t.spent) + ' a month · ' + money(t.needs) + ' needs · ' + money(t.wants) + ' wants.</p></section>'
    + '<section><h2>Add an expense</h2><form id="add-expense" class="form">'
    + '<input name="label" required placeholder="What is it? (e.g. Internet)" maxlength="60">'
    + '<select name="category">' + CATEGORIES.map((c) => '<option>' + c + '</option>').join('') + '</select>'
    + '<select name="kind"><option value="need">Need</option><option value="want">Want</option></select>'
    + '<input name="amount" type="number" min="1" step="1" required placeholder="Amount $/mo">'
    + '<button type="submit">Add expense</button></form>'
    + '<p><button id="reset">Reset to the sample household</button></p></section>';
}

function pageGoals() {
  const cards = state.goals.map((g) => {
    const pct = Math.min(100, g.saved / g.target * 100);
    const months = monthsToGoal(g);
    const done = g.saved >= g.target;
    return '<article class="card"><p class="card-label">' + esc(g.name) + '</p>'
      + '<p class="card-value">' + money(g.saved) + ' <span class="of">of ' + money(g.target) + '</span></p>'
      + '<div class="goal-track"><span style="width:' + pct.toFixed(1) + '%"></span></div>'
      + '<p class="card-note">' + pct.toFixed(0) + '% saved · ' + money(g.monthly) + '/mo → '
      + (done ? 'goal reached!' : months === Infinity ? 'set a monthly amount to see the finish date' : months + ' months to go') + '</p></article>';
  }).join('');
  return '<section><p class="kicker">SAVINGS GOALS</p><h1>Savings goals</h1>'
    + '<p class="lede">Three goals, each with a target, what is saved so far, and a monthly contribution. The bar and the finish date come from those three numbers.</p></section>'
    + '<section><div class="cards">' + cards + '</div></section>'
    + '<section><h2>Add a goal</h2><form id="add-goal" class="form">'
    + '<input name="name" required placeholder="Goal name (e.g. New roof)" maxlength="60">'
    + '<input name="target" type="number" min="1" step="1" required placeholder="Target $">'
    + '<input name="saved" type="number" min="0" step="1" value="0" required placeholder="Saved so far $">'
    + '<input name="monthly" type="number" min="0" step="1" value="100" required placeholder="$ per month">'
    + '<button type="submit">Add goal</button></form></section>';
}

function pageTips() {
  return '<section><p class="kicker">GUIDE</p><h1>Make the budget stick</h1>'
    + '<p class="lede">Six habits that matter more than any spreadsheet. No products, no sign-ups — just the parts that work.</p></section>'
    + '<section><div class="cards">'
    + TIPS.map((tip) => '<article class="card"><p class="card-label">' + esc(tip.title) + '</p><p class="card-note">' + esc(tip.body) + '</p></article>').join('')
    + '</div><p><a class="btn" href="#/budget">Back to the budget →</a></p></section>';
}

function bindBudgetPage() {
  const incomeBtn = document.getElementById('save-income');
  if (incomeBtn) incomeBtn.addEventListener('click', () => {
    const v = Number(document.getElementById('income').value);
    if (v > 0) { state.income = Math.round(v); saveState(); route(); }
  });
  document.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    removeExpense(b.getAttribute('data-del'));
    route();
  }));
  const form = document.getElementById('add-expense');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    addExpense(String(f.get('label')).trim(), String(f.get('category')), Math.round(Number(f.get('amount'))), String(f.get('kind')));
    route();
  });
  const reset = document.getElementById('reset');
  if (reset) reset.addEventListener('click', () => { resetSample(); route(); });
}

function bindGoalsPage() {
  const form = document.getElementById('add-goal');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    addGoal(String(f.get('name')).trim(), Math.round(Number(f.get('target'))), Math.round(Number(f.get('saved'))), Math.round(Number(f.get('monthly'))));
    route();
  });
}

function route() {
  const hash = location.hash || '#/';
  let html;
  if (hash.startsWith('#/budget')) html = pageBudget();
  else if (hash.startsWith('#/goals')) html = pageGoals();
  else if (hash.startsWith('#/tips')) html = pageTips();
  else html = pageDashboard();
  app.innerHTML = html;
  bindBudgetPage();
  bindGoalsPage();
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', (hash === '#/' || hash === '') ? href === '#/' : href === hash.split('?')[0]);
  });
  window.scrollTo(0, 0);
}

addEventListener('hashchange', route);
route();
