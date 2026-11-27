// Home Ledger — the sample household and the rules the tool applies.
// The Alvarez family is a sample: two adults, one child, take-home pay
// $5,850 a month. Every figure is editable in the app; the tool recomputes
// everything from what you type. The 50/30/20 rule is the standard
// needs/wants/savings split popularised by Elizabeth Warren's "All Your Worth".
'use strict';

const SAMPLE = {
  household: 'The Alvarez family — 2 adults, 1 child',
  income: 5850,
  expenses: [
    { id: 'rent', label: 'Rent', category: 'Housing', amount: 1850, kind: 'need' },
    { id: 'groceries', label: 'Groceries', category: 'Food', amount: 720, kind: 'need' },
    { id: 'utilities', label: 'Electric, water, gas', category: 'Housing', amount: 210, kind: 'need' },
    { id: 'transport', label: 'Car + transit', category: 'Transport', amount: 320, kind: 'need' },
    { id: 'insurance', label: 'Health + car insurance', category: 'Health', amount: 280, kind: 'need' },
    { id: 'phone', label: 'Phones', category: 'Bills', amount: 95, kind: 'need' },
    { id: 'debtmin', label: 'Minimum card payment', category: 'Debt', amount: 150, kind: 'need' },
    { id: 'dining', label: 'Dining out', category: 'Food', amount: 240, kind: 'want' },
    { id: 'streaming', label: 'Streaming services', category: 'Fun', amount: 45, kind: 'want' },
    { id: 'gym', label: 'Gym', category: 'Health', amount: 55, kind: 'want' },
    { id: 'clothes', label: 'Clothes', category: 'Shopping', amount: 120, kind: 'want' },
    { id: 'fun', label: 'Movies + outings', category: 'Fun', amount: 150, kind: 'want' },
  ],
  goals: [
    { id: 'emergency', name: 'Emergency fund', target: 15000, saved: 6400, monthly: 400 },
    { id: 'vacation', name: 'Summer vacation', target: 2400, saved: 900, monthly: 150 },
    { id: 'car', name: 'Next car', target: 8000, saved: 1200, monthly: 300 },
  ],
};

const RULE_TARGETS = { need: 50, want: 30, save: 20 };
const CATEGORIES = ['Housing', 'Food', 'Transport', 'Health', 'Bills', 'Debt', 'Fun', 'Shopping', 'Other'];

const TIPS = [
  { title: 'Pay yourself first', body: 'Move savings out on payday, before spending starts. A transfer you never see is a transfer you never miss.' },
  { title: 'Keep 3–6 months of expenses', body: 'An emergency fund covers a broken car or a lost job without a credit card. Start with $1,000, then build to three months of needs.' },
  { title: 'Needs over 50% is a warning, not a failure', body: 'In expensive cities rent alone can push needs past half your pay. The fix is usually income or housing, not skipping lunch.' },
  { title: 'Audit subscriptions twice a year', body: 'Streaming, apps and memberships creep. List them all, cancel what nobody used in the last month.' },
  { title: 'Give every dollar a job', body: 'Budget to zero: income minus needs, wants and savings should be $0 left unassigned — not $0 left over.' },
  { title: 'Review monthly, not daily', body: 'Check the plan once a month, adjust the categories that blew up, and leave the rest alone. Daily guilt helps nobody.' },
];
