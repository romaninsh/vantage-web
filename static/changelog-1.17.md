# Vantage 1.17

Rebuild mode: give Vantage access to an app you already run, and the agent rewrites it on the same
database. It studies the original's screens, source code and data structure with the app open in a visible browser window. Asks you in plain words if it sees opportunity to improve. Rebuild runs longer, but the result is production-ready feature-complete app with test-suite. Clean modern web UI that is familiar to your users. All features cross-checked. Like it? Run it alongside your existing app - no data migration.

## What's new

- Rebuild mode tracks the copy in `agents/`: the parts, each feature with where it was found, and
  your answers. The agent compares the old and new screens for ease of use and polishes the
  weaker one.
- Once the admin menu passes about ten pages, the agent groups and orders it instead of listing
  every table.
- The agent can test what clients get through an API: columns, filters, refused writes and scope.
- A new `vantage-architect` skill reviews a large build for duplicated code and a structure that
  will hold more areas, at major milestones only: before a new app area, past a size threshold, or
  when something is found built twice.
- Fix: "Agree and continue" on the setup panel stays disabled until you open the terms.
- Fix: when you aren't logged in to Claude, setup now asks you to sign in instead of showing
  "Signed in", and Vantage opens setup again at launch if you've logged out since.

## 1.17.12

- A scenario test step can say what the database computes: `db.ensures("basket_item", |row| …)`
  in its `db:` keeps a basket's total in step after every write the action makes, and the report
  lists those values as assumed.
- A nested action's `log_event` works in scenario tests, and `app.*` has its defaults in tests and
  data scripts.

## 1.17.11

- A script action can declare what it returns (`returns: { undo: { type: string } }`). A run
  that returns something else fails, naming the action and the field, and an atomic action rolls
  back. In a web frontend, the action's method answers with that value, typed.

## 1.17.10

- A scenario test run can be cancelled: a red cross in the test popover stops it, and stopping the
  agent's turn stops the run the agent started.
- Each test step has 5 s. A step that runs over fails with "step ran over 5 s", and the rest of
  its scenario is skipped. The agent can set another limit for one run.
- `sleep`, `wait` and `wait_until` in a test's `before:` or `assert:` fail the step at once and
  say to move the clock with the step's `clock:`. In an action, `sleep(ms)` still moves the test's
  clock.
- Live `sleep(ms)` is limited to 60 s.

## 1.17.9

- The folder button on the new-app screen picks where your Vantage projects go; the new app gets a
  folder of its own inside it, so the location can already hold other projects.
- Fix: starting a new app under the name of an existing project asks whether to open that project
  instead, rather than failing.

## 1.17.8

- Progress in the title bar: the agent registers its build checklist, the title bar shows how far
  it is (`Build 42%`), and clicking it opens a page with every step: when it finished, how long it
  took, and the tables, pages and tests it added.

## 1.17.7

- The agent's question cards fit the panel: long questions and options wrap, the body scrolls
  under a fixed header and buttons, and "Other…" and "Add a note…" grow as you type and stay in
  view.
- The secret card wraps long names, links and steps, and its buttons fit at any panel width.

## 1.17.6

- The agent puts each access rule where it belongs: company separation and who sees what as table
  rules, a role as an `if` in the rule, and "only through actions" on the API entity instead of a
  hook that throws.

## 1.17.5

- Fix: a long agent thread no longer slows the whole window. Each frame redraws only what changed
  in the thread, and the test badge's spinner no longer redraws the page under it.
- Fix: an agent can see and pick the desktop's person in the title bar (`ui_tree` lists the
  picker; `ui_interact` chooses, with "Allow MCP agents to write data" on).

## 1.17.2

- Row rules can combine relations with `or()` and `and()`, match a list with `in`, and test the
  row itself with `t.where(..)`, so "assigned to me, or a follower, and in my companies" needs no
  raw SQL.
- A new record under such a rule is checked when its action finishes, so the link rows the same
  action writes count. If it still doesn't fit, the whole action is rolled back.
