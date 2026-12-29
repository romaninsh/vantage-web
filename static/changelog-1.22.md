# Vantage 1.22

You can talk to the agent. Click the microphone beside Send, speak, and your words appear as you
say them. The speech model runs on your Mac and reads what you already said in the conversation, so
the names in your project come out spelled the way you typed them. What you say is not sent
anywhere until you send the message.

## What's new

- The agent panel has a microphone. Stop puts the text into the prompt for you to check; Send sends
  it at once. The conversation still scrolls and the rest of the app still works while it listens.
- The first click asks before it downloads the speech model: 1.9 GB, about 2.5 GB on disk. You can
  cancel, and the download carries on from there next time.
- Right-click the microphone to remove the speech model.
- It knows how to spell common product names, such as GitHub, GCP and SurrealDB.
- Dictation needs a Mac with Apple silicon and understands English, with an accent too.
- The microphone turns off by itself after a minute of silence, and it waits while the agent is
  working.

## 1.22.1

- "Report feedback…" sends to our own server instead of Sentry, and you can ask to be notified when
  the issue is resolved. The form stays open with your text until the feedback has arrived, and only
  then is the agent's `FEEDBACK.md` deleted. The terms say so, so Vantage asks you to agree to them
  once more.

## 1.22.3

- The agent panel's model list has Claude Opus 5.6. The Claude agent updates itself the next time it
  starts.
- The agent panel remembers the model you pick, and new conversations start on it. Until you pick
  one, they start on the agent's Default model.

## 1.22.4

- Fix: the agent gets its browser even when you start a conversation while the browser is still
  downloading. Before, that conversation stayed without one until you opened it again.
- The button on the welcome screen says "Read the terms of use" and opens them; you agree beside
  them. The separate "Full terms" link is gone.

## 1.22.5

- Fix: on SurrealDB, a row added to a table stored under another name (`surreal: { table: … }`) gets
  an id of the table it is stored in, and a link to such a row leads to it.

## 1.22.6

- A `type: duration` column shows a length of time as `2h 45m` in grids, forms, charts and stat
  cards. Type `90m` or `1.5h` to set one, and `>2h` in a filter field to find longer ones.
- Fix: picking a record whose id has a colon in it saves the right id on every database.
- Fix: stacked bar charts with values below zero draw every layer on one scale.

## 1.22.7

- Fix: rows that fail to load no longer look as if they're still loading. A grid shows "Could not
  load these rows" with a Retry button, and keeps the rows it already has; the app log has the
  reason. A dropdown shows the message and asks again when you reopen it. Kanban boards and
  activity feeds keep their rows when a later load fails.

## 1.22.8

- A table file with a key Vantage doesn't know, such as a misspelt `colums:`, is reported with that
  key and the table is left out. Before, the key was ignored.

## 1.22.9

- Actions can sign and check tokens with a key kept in your project's secrets: `jwt.sign`,
  `jwt.jwks` and `jwt.verify`, for example to issue licences that a server renews later.

## 1.22.10

- Enterprise builds ask for their seat on the setup screen: `Activate` on the `Licence` row opens
  your browser, and the app no longer quits after you activate. They open on the new-app screen,
  without the welcome screen and the intro.
- The prompt on the new-app screen opens empty instead of holding the bakery demo request.

## 1.22.11

- Vantage, Vantage Nightly and other builds from 1.22.11 on show the same agent conversations for
  a project. They are kept in the project, in `.claude/vantage/`, which `.gitignore` leaves out,
  and publishing or installing an app does not copy them. The first build to open a project moves
  its own conversations there; those held by other builds are not merged in.

## 1.22.12

- You can no longer create or install a project in iCloud Drive, Dropbox, OneDrive, Google Drive or
  Box, or in Desktop and Documents while iCloud syncs them, because syncing stalls the app. The
  new-app screen, the app installer and the connect wizard ask you to choose another folder.

## 1.22.13

- Fix: a server API that shows a table from a datasource type an enterprise build adds (such as
  logs) refused to start, saying the table was unknown.

## 1.22.14

- Fix: the macOS desktop app failed to build since the iCloud folder check in 1.22.10.
