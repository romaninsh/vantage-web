# Vantage 1.19

A workflow in `workflow/<name>.yaml` watches the records of a table that its `where:` selects and
runs a row action on each one, and the desktop runs it while the project is open. A `type: cmd`
datasource can run its command inside a service of the project's composer stack, so a tool such as
ImageMagick doesn't have to be installed on your Mac.

## What's new

- Workflows show under their own heading in Services: each row has its source, whether it reacts
  to changes (`live`) or polls (a source without a change feed, such as SQLite, polls every 30 s),
  its state, the records pending, what it processed and skipped this session (failures and
  duplicates), and Start or Pause, Run once and Restart. The last error opens the
  `workflow:<name>` feed, which logs each run's start and end.
- The desktop runs a workflow one record at a time, as your session, exactly as a click on the row
  action runs it. A `start: auto` workflow starts with the project, once its composer stack is up,
  only under a profile marked `local: true` in `application.yaml`; on any other profile you start
  it from Services. Switching profile stops every workflow.
- `run_in: { service: magick }` on a `type: cmd` datasource runs its command with `docker exec` in
  that composer service. A service `composer.yaml` doesn't declare stops the datasource loading,
  and a call while the service is stopped fails with "start it in Services". The published server
  ignores `run_in` and runs the command from `PATH`.
- The new-datasource dialog offers Kafka: a `type: kafka` datasource takes the broker's URL, and
  each table on it names its topic in `kafka: { topic }`. A message Kafka gives up on after its
  last delivery shows in the workflow's feed as `dropped`, with the last error.
- `references:` takes `kind: contains_one` and `kind: contains_many` with a `column:`, the records
  a `json` column holds, so a filter can say `t.ref("tags").where("name", "urgent").exists()`.

## 1.19.2

- The new-app screen opens with an example prompt typed in and selected, so Start builds it and
  typing replaces it.

## 1.19.3

- The agent in the agent panel uses only the tools Vantage gives it, such as its own browser, and
  no longer picks up other tool servers set up on your Mac.
- When an app has both desktop pages and a website, the agent asks which one a change is for when
  the request doesn't say, and remembers the answer.

## 1.19.4

- A step struck through in the agent's checklist (`~~Deploy~~`) shows as skipped and counts
  towards the percentage.
- A big job after the first build, such as a rewrite, gets its own checklist and label in the
  title bar, instead of the agent rewriting the first build's.
- Fix: steps ticked together no longer each show the same time taken and the same things added;
  the first one carries them.

## 1.19.5

- Fix: the title bar's progress stayed on the main list while the agent worked through another one.

## 1.19.6

- The Project menu (Project Settings, Open Project…, Open Recent, Welcome) is in the menu bar for
  every project, including ones whose layout has no project switcher.

## 1.19.7

- The window is drawn by the current GPUI Kit: bar charts round their axis to whole steps and grow
  in when they appear, and more of the window is named for screen readers.

## 1.19.8

- Every control and text in the window has a name in the accessibility tree: form fields carry
  their labels, grid rows and cells their values, icon buttons a word (Agent, Secrets, Send), and
  toasts are read out. VoiceOver, agents and Peekaboo can find and drive Vantage by name.

## 1.19.10

- When the agent asks for a password or other secret values, Tab moves between the fields.
  "Answer differently" is a button now, and ctrl/cmd+Enter sends the answer typed there.

## 1.19.11

- A `type: binary` column works on MySQL (`LONGBLOB`), SurrealDB (`bytes`) and MongoDB, as well
  as SQLite, Postgres and memory, so a file upload, `media:` and thumbnails work there too. On
  MongoDB a file stops at 12 MB, as a document holds at most 16 MB.
