# Vantage 1.23

An app can sign people in on your machine without its real identity provider. Add an `api/dir.yaml`
of `kind: idp-mock`, list the test people under `idp.identities`, and point the app's
`oidc_provider.issuer` at the mock's URL for the local profile only. Sign-in shows a page where you
pick who you are.

## What's new

- `kind: idp-mock` runs in the APIs panel like any other API, with its own address and log. It takes
  no `auth:`.
- Set `authorize_params: { login_hint: owner }` on the provider to sign in as `owner` without the
  page.
- Each identity can have an email, a name, roles, groups and any other claims. Tokens carry one
  role, the first in `roles` (`member` if there is none), plus any groups. Email, name and other
  claims are in the ID token and `/userinfo`, not the access token.
- Tests can `POST` to the mock's `/mint` to get tokens for an identity. The mock answers callers on
  your own machine only, so a backend in a container can't reach it.
- `kind: idp`, the full identity provider, is a Vantage Enterprise API kind. Other builds refuse it
  with a message.
- The agent can set up sign-in for the apps it builds. It first asks whether to keep the list of
  people in the app or use an outside identity provider, and for an outside one sets up the app's
  side and the local mock. In Enterprise builds it can also make an app that is itself the sign-in
  for other apps: people, clients, grants, upstream providers and the policy.
- A project opens in one window at a time, including across Stable, Nightly, Dev and Enterprise
  builds. Opening one that another window has shows a dialog with Cancel, and it opens once that
  window closes it.
- At launch, if another window has your most recent project, the app starts on the start screen.
- Enterprise builds have New Window in the app menu (Cmd-Shift-N, or Ctrl-Shift-N outside macOS),
  which starts another copy of the app on its start screen.
- A profile can open tunnels, such as an ssh port-forward, under `profiles.<name>.tunnels` in
  `application.yaml`. While the profile is active, each `forward:` command runs on a free local port,
  starts again when it stops, and runs its `login:` command when it keeps failing. Datasources read
  the address as `${tunnel.<name>.url}`.
- A table that receives live rows keeps the rows you are reading still when new ones arrive above
  them; scrolled to the top, you see the new rows come in.
- A `kind: rest` API no longer needs to list in `actions:` the actions that its `routes:`, `sign_in`
  and entity `actions:` and `methods:` already name.
- Fix: a `type: cmd` datasource passed `${profile.*}` in its `env:` to the program as written.
- Fix: an action using `session.check_id_token(token)` couldn't sign in someone who already had an
  account.
- Fix: a sign-in action could let a token for another subject with the same verified email sign in
  as an identity already linked (`iss`/`sub`) to someone else.
- Fix: Enterprise builds of 1.23.2 crashed at startup.
- Enterprise builds check for updates with our update service, sending their seat certificate, so
  the machine shows under its company in the client portal. They are offered their company's builds.
- Every build gets its updates only from our update service now, and the Update button shows the
  offered build's release notes from it.
