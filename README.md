# Home Ledger — a household budget that adds up

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/nullurl/budgetsite-repo/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/nullurl/budgetsite-repo/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A working household budget tool: a dashboard with take-home pay, spending
and savings, a Budget page that checks the household against the 50/30/20
rule with live bars, an expense list you can add to and remove from, savings
goals with finish dates, and a short guide to making a budget stick.

- **Everything works:** change the income, add or remove an expense, add a
  goal — every total, chart, bar and verdict recomputes at once, and edits
  persist in the browser. No placeholder, no dead control.
- **Real figures:** the sample household (two adults, one child, $5,850
  take-home a month) is labelled as a sample and fully editable; the 50/30/20
  rule is the standard split from Elizabeth Warren's "All Your Worth".
- **Tech:** plain static files under `app/`, no build step, no framework, no
  network — charts are hand-built SVG from the numbers. `app/index.html`
  opens in desktop Chrome and on a phone and works offline.

Built for the [household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457) on make.fun.
