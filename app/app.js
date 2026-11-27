// Home Ledger — state, maths and saving. One clear job: the budget itself.
'use strict';

const STORE_KEY = 'home-ledger-v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.income === 'number' && Array.isArray(parsed.expenses)) return parsed;
    }
  } catch (err) { /* a fresh start is fine */ }
  return JSON.parse(JSON.stringify(SAMPLE));
}

function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (err) { /* saving is optional */ }
}

const state = loadState();

function totals() {
  const needs = state.expenses.filter((e) => e.kind === 'need').reduce((a, e) => a + e.amount, 0);
  const wants = state.expenses.filter((e) => e.kind === 'want').reduce((a, e) => a + e.amount, 0);
  const spent = needs + wants;
  return { needs, wants, spent, saves: state.income - spent };
}

function byCategory() {
  const map = {};
  for (const e of state.expenses) map[e.category] = (map[e.category] || 0) + e.amount;
  return Object.entries(map).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
}

function monthsToGoal(g) {
  const left = g.target - g.saved;
  if (left <= 0) return 0;
  if (!g.monthly || g.monthly <= 0) return Infinity;
  return Math.ceil(left / g.monthly);
}

function addExpense(label, category, amount, kind) {
  state.expenses.push({ id: 'e' + Date.now(), label, category, amount, kind });
  saveState();
}

function removeExpense(id) {
  state.expenses = state.expenses.filter((e) => e.id !== id);
  saveState();
}

function addGoal(name, target, saved, monthly) {
  state.goals.push({ id: 'g' + Date.now(), name, target, saved, monthly });
  saveState();
}

function resetSample() {
  const fresh = JSON.parse(JSON.stringify(SAMPLE));
  state.income = fresh.income;
  state.expenses = fresh.expenses;
  state.goals = fresh.goals;
  saveState();
}
