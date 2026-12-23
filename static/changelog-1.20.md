# Vantage 1.20

A workflow's action can call a language model. `provider/<name>.yaml` names the model service
(`kind: ai`, any service that speaks the OpenAI chat-completions API) and keeps its key in the
profile's secrets; the action's script calls `ai("<name>").complete(#{ messages, json })` and gets
the reply with the tokens and cost it used.

An action that decides a record needs a person calls `reject(reason, details)`. With `dead_letter:`
on the workflow, that record, and any record that runs out of attempts, gets a row in a table of
the app with the reason, the details and what it cost, and the dead-letter table's `redrive`
action sends it round again. The desktop and vantage-server 1.20 run all of this the same way.

## What's new

- `provider/` is a new folder of the project, with a README and a schema like the others.
- `kind: ai` providers take `url`, `api_key`, `model`, `timeout`, `max_tokens`, `max_calls` and
  `budget`; `complete` is refused inside `atomic`, because a model call can't be rolled back.
- `reject(reason, details)` in an action stops the retries for that record.
- `dead_letter: { table, mark, fields }` on a workflow, and `redrive` on its table.
- `columns: { tokens_in, tokens_out, cost }` on a workflow adds up what each record's runs used.
- A provider file is read when the project opens; reopen the project after changing one.

## 1.20.1

- `type: object-store` datasources: an S3, Google Cloud Storage or MinIO bucket, with a table per
  key prefix under `tables:`. Grids list its objects, and actions upload by link, `move`, `head`,
  `put_file` and `save_to_file`. The keys come from the profile's secrets.
- Project → Reveal Files Folder opens the folder `put_file` reads relative paths from.
- The datasource dialog shows an object store as "Object store" and doesn't save one; edit its YAML.

## 1.20.2

- The agent opens a pull request before a branch passes about 50 changed files, and writes its
  description for the person who asked: their own requests, what was built, the checks and pictures.

## 1.20.3

- A copy of an existing app has its architecture reviews in its checklist from the start: one at
  the end, and one for about every 50 tables or 50 actions before that, each run with the tests
  passing.
- A feature built in several pull requests goes out as one stack that starts at `main`: every
  branch gets its pull request before the next part begins, and on GitHub they are grouped with
  `gh stack` so the whole stack merges into `main` together.

## 1.20.4

- Ask the agent for an About screen and the web app gets one: what the app is, the prompt it
  started from, how it was built in measured numbers, and a "Built with Vantage" credit. The
  sections are the same in every app; the words and the look are the app's own.
- A README the agent writes follows one outline, and a new repository is licensed under Apache
  2.0 with a `NOTICE` that carries the credit.
- A pull request the agent opens is up to date with its base and free of conflicts: the base is
  merged into the branch first, and the pull request is checked again after it opens.
- A pull request's "Requirements" quote only what that change answers. Messages about how to
  work are left out, and a change that came from a review says so under "Why this change"
  instead of borrowing quotes.

## 1.20.5

- Grids, lists and dropdowns jump to any row of a table its source counts. The grid footer reads
  `Loading more: 300 of 100,580 rows` (`Loading more: 300 rows so far` before a count) as rows load.

## 1.20.6

- An action says who may run it with `allow:`, a Rhai condition over `session`
  (`allow: 'session.role in ["admin", "manager"]'`). It is checked on every run, also when another
  action calls it.
- Row and toolbar buttons for actions you may not run are hidden. While the desktop views as
  someone, it shows that person's buttons.

## 1.20.7

- The agent reads what a page shows with `ui_read`: headings, field values, the rows in view, the
  status line and open dialogs, as text, without a screenshot. A password the person revealed with
  "Show password" reads as it shows.
- Once the agent has read a page, the window keeps its accessibility tree on until it closes, which
  costs about 14% more per frame.

## 1.20.8

- The menu follows the open page: an icon rail chooses the section that holds it, and an
  accordion or tree opens the sections above it, also for a page opened from a link or a button.
- The status bar describes the open page's current list: the one last used, else the first. It
  follows tabs, dialogs, sheets and side panels, and a page with no list leaves it empty.
- Kanban boards, trees, `params.text` lists and activity feeds report there too: `42 cards`,
  `128 items`, `64 entries`. With several on a page, the line starts with the table's name.
- `status: <name>` on a page keeps the status bar on that component.

## 1.20.9

- Long text in a grid or tree cell fades out over its last letters instead of running into the
  next cell. A title ends before its tags, its primary button and "…".
- Money shows thousands separators: `$34,394.00`. A money or number cell too narrow for its value
  shortens it, `$8,878,240…`, `$8,878K…`, `$8.8M…`, and never shows a digit the value doesn't
  have; hovering shows the full value. Before, a narrow cell cut the first digits off.
- Dates, times and byte sizes end with "…" when cut.
- Automatic column widths go up to 680 px, 400 px for a pinned column.
- A row's primary action is an outlined button.

## 1.20.10

- A note typed on the agent's question card reaches the agent even when no option is picked. Before,
  it was dropped and the agent was told nobody had answered.
- Submit and Next on that card wait until something is picked or typed; "Skip all" still skips. Esc
  in a box with text in it leaves the box first, and skips on the second press.

## 1.20.12

- The agent finds out who will use your app before it builds anything. People you trust with all the
  data work in Vantage itself, where lists and forms are ready from the start. Customers, and staff
  who may see only their own records, get pages in a browser with a sign-in.
- A new app starts with its database, on your computer. Then the agent builds the dashboard or the web
  pages first, depending on who the app is for. A shared database comes up when you want to share it.
- In a copy of an existing app, each group of people is settled the same way, so the parts only you
  set up no longer get web pages of their own.
- Ask to put the app online, and the agent first explains what can go online and asks who should
  reach it.

## 1.20.13

- A relation joined on several columns (`keys:`) works in dotted columns, roll-ups and counts on
  SQLite, Postgres and MySQL, and its binder tab opens the row that matches every key.
- `manager.name` on an employee, a dotted column back to the same table, shows the manager's name.
- `foreign_key:` on a column's has_one names the target's column (`country.code`). A column joined
  that way, or by `keys:`, is a plain input in forms, not a dropdown, and on SurrealDB it is saved
  as plain text, not as a record link.
- A binder tab for a column reference with no `foreign_key:` or `keys:` opens the target's row by
  id on every datasource, also when the target names its id with `id_column:`.

## 1.20.14

- Buttons whose `when:` reads a list (`session.roles.contains("admin")`) now show; that condition
  used to fail and hide them.
- A hook refuses with its own message when a `lib/` function it calls uses `fail("…")`, and
  `before_insert` and `validate` can read the new row's `id`.
- `parse_json` in actions and hooks reads any JSON, and `try` / `catch` catches text that isn't JSON.
- Fix: on PostgreSQL, saving a row with a timestamp could fail with "incorrect binary data format".
- Fix: with integer user ids on PostgreSQL, a password change reported an error and left the
  person's other sessions signed in.
- Fix: a scenario test's hooks see the values that `where(..)` and `ref(..)` give a new row.

## 1.20.15

- An API can answer in another product's format. Each operation on a REST entity (list, create, get,
  patch, put, delete) can be handed to one of your actions, which reads the request and writes the
  answer. Strapi's own client works against such an API. Ask the agent for "a REST API that answers
  like Strapi".
- An action can set the status of its answer: `return respond(404, …)`.

## 1.20.16

- The agent's questions cover the window until they're answered: pick an answer, add a comment,
  and send. Nothing behind the card reacts to keys or clicks while it's open.
- An answer can carry a drawing: the agent sketches each option (who reaches the app, how a page
  could look), and picking one shows its version. The picked drawing is saved with the answer.

## 1.20.17

- Fix: an action that calls `spawn_sim` on Vantage Server failed with "no project is open", so a
  web button couldn't start a faker datasource's sims.
- Fix: when a ticked step opened the progress drawer by itself, the cursor left the agent's input
  until the drawer closed. Typing now carries on while it shows.

## 1.20.18

- Tests only: the label and progress widget tests that checked the same thing are merged, and the
  checks every widget gets from `conformance!` are kept as approved exceptions.

## 1.20.19

- Fix: a related-record tab joined on several keys could stay blank until you switched tabs.
