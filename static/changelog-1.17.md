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
- Fix: "Agree and continue" on the setup panel stays disabled until you open the terms.
