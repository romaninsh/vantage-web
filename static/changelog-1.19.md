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
