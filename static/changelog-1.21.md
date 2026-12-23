# Vantage 1.21

An API knows who is calling it. An action reads the caller's address, country and chosen headers
as `request`, a public site can log when each visit starts and ends, and the app and
vantage-server 1.21 read these the same way.

## What's new

- An action can read who is calling: `request.ip` is the caller's address, with its `country`
  from the load balancer, and `request.header("name")` reads any header the API lists under
  `client_headers:`; a credential header can never be listed. Which proxy to believe is set per
  profile with `trust_forwarded` and `country_header`. A scenario step can give these as
  `request:`. A body can hash the address with `secret_hash(request.ip, "ip_salt")`.
- A public site can log each visit: `session_start` and `session_end` reach your `log_events:`
  script, with the reason a session ended. An anonymous session can now remember a visitor's
  choice, such as a language, with `session.set`.
- An API file that takes its tokens from an untracked file (`tokens: !include ../private/t.yaml`)
  opens on a fresh clone with a warning instead of an error. Only the profile that needs the file
  refuses to start.
- An API the app serves on this machine is plain http on `127.0.0.1`, as vantage-server's
  `--localhost` is; vantage-server on its own now assumes https behind a load balancer.
- Visitors of an API the app serves stay signed in when you edit a datasource or save secrets.
- A project with no profiles runs as `local`, so policies bound to `local` apply on the desktop
  too, as on vantage-server.

## 1.21.1

- Sign-in can check an ID token (Google or another issuer) with `session.check_id_token`, a
  `kind: rest` API can accept callers by signed token with `auth: { oidc: … }`, and a bearer
  datasource can read its token from a file with `token_file`.

## 1.21.3

- Action bodies on vantage-server, datasource rules and `session:` scripts read `application.yaml`
  variables as `app.*`, as desktop scripts do, and a variable's `default:` may be
  `${profile.x}`. A request accepted by an API's `oidc` mode skips `session.valid`.

## 1.21.4

- The agent's `ui_navigate` fails at once while the app window is still opening, instead of after
  5 seconds.

## 1.21.5

- A REST action can redirect, set headers such as `cache-control`, and set the `__Host-` cookies its
  API lists under `cookies:`, with `respond(status, body, headers)`. `request.cookie` reads them.
- An action can call other services with `http.request`, sign ID tokens with `id_token.sign` and
  publish the public key with `id_token.jwks()`.
- Scripts also have `pkce_s256`, `url_query` and `d.unix`, and an action on an API with `none` auth
  reads the caller's bearer token as `request.bearer`.
- A REST route can name its method and take `{name}` path parameters (`"GET /jwks"`), and an API can
  sit at `path: /`.
- `session.check_id_token` takes `discovery` and `ca_file`, for an issuer served at another address
  or under a private CA.
- The deploy skill shows one container serving a public API and an internal one over TLS
  (`VANTAGE_API`, `VANTAGE_TLS`), with the certificate renewed in place.

## 1.21.6

- A page the agent opens with `ui_navigate` appears at once, without a wait of up to 0.3 seconds.

## 1.21.7

- The agent's `ui_interact` and `ui_read` answer at once, without a wait of up to 0.3 seconds, and
  calls sent together take effect in the order they were sent.

## 1.21.8

- A page a script opens (`open`, `navigate`, `back`, `close`, `toggle`) appears as soon as the
  script ends, without a wait of up to 0.3 seconds.

## 1.21.9

- Toasts and links from scripts (`toast`, `notify`, `open_url`) appear at once, without a wait of up
  to 0.3 seconds. Past 20 toasts in a second, the latest 20 of the rest follow when it ends.
- A script of a project that is closing no longer shows toasts or opens links.

## 1.21.10

- A modal a script opens with `modal(…)` appears at once, without a wait of up to 0.3 seconds, and
  the script carries on as soon as it is answered.
- `close(value)` can answer a modal with binary data. Answering with a function or a handle is now
  an error.

## 1.21.11

- The agent's `ui_layout` answers at once, without a wait of up to 0.3 seconds. With no app window,
  `ui_layout` and `ui_tree` fail at once and say so.
- Fix: a click or a value the agent sent could reach the wrong button or field when the page was
  rebuilt at that moment.

## 1.21.12

- A press the agent makes with `ui_interact` waits up to 5 seconds for what it started, and its
  answer says what came of it: it ended, it failed and why, a dialog or a page opened, or it still
  runs.
- `last_failure` in the agent's `ui_tree` includes failures of page buttons.
- Fix: with "Allow MCP agents to read data" off, the agent could still read the title of an open
  action dialog, which can name a record.
- Fix: with the agent's read or write switch off, it could still run an entry of the title bar's
  identity menu, or dismiss a waiting modal with a layout reset, through `ui_layout`.

## 1.21.13

- A plugin widget runs no actions by itself any more. `actions.x()` in `on_ready:` fails with a
  message on the page, and in `on_event:` it works once someone has clicked or scrolled in the
  widget.
- Fix: with both of the agent's switches off, it could still run a project action by opening a page
  whose widget called one, or by editing that page's file.

## 1.21.14

- Fix: in a project open when the app started (from a path argument or as the last project
  reopened), scripts missed its secrets and `app.*` variables, and `secrets.set` asked to save to
  the wrong `.env`.

## 1.21.15

- Fix: when the list the status bar describes closed or was hidden, the bar jumped to the first list
  on the page. It now goes back to the one you used before.

## 1.21.16

- Build progress in the title bar, on the building card and on the progress page updates as soon as
  the checklist is saved, without a wait of up to 0.3 seconds.
- Fix: a progress file read in the middle of a save, while it was still empty, lost the times of
  its finished steps.

## 1.21.17

- Fix: in a project with no datasources that was open when the app started, scripts could not use
  its `provider/` files: `ai("classifier")` failed with ``no provider `classifier` ``.

## 1.21.18

- Fix: a mistake in a file that every connect reads, such as a malformed `variables:` in
  `application.yaml` or an unknown `kind:` in a `provider/` file, crashed the app on every launch
  before the window appeared. The project now opens with no datasources and the app log names the
  mistake. After you fix it, reopen the project or restart the app.
- Fix: after a project failed to connect at startup, its APIs and the agent's tools ran without its
  access rules until a connect succeeded. The rules now apply.

## 1.21.19

- An API can sign browsers in at Keycloak, Google, Entra or another OpenID Connect provider: declare
  it as `oidc_provider:` (or `oidc_providers:`) in `application.yaml` and set `login: true` on the
  API's `session`. Its `sign_in` action decides who may enter, using `session.check_id_token`,
  `session.find_identity` and `session.link_identity`; the identity table needs `iss` and `sub`
  columns. The app serves the sign-in pages for an API on this machine, as vantage-server 1.21.3
  does.
- With `login:`, sessions end 8 hours after sign-in or after 30 idle minutes (`session.max_age`,
  `session.idle`), and a session table needs `created_at` and `last_seen_at` columns. A provider's
  `logout_at_provider` and `backchannel_logout` carry a sign-out to and from the provider, and
  `keep_tokens` keeps its access token on the session; each needs its own session columns.
- An API's `oidc:` accepts access tokens with `token: access`, and `bearer: { resolve }` checks any
  other token with your own action. MCP clients can sign their person in under
  `oidc: { token: access }`. A `resolve` that can't do its work now answers 503, not 401.
- An API's `oidc:` and `session.check_id_token` take only ID tokens now. If an API's callers send
  access tokens, set `token: access` on its `oidc:`.
- A profile can't be called `session`, `oidc`, `secret`, `tokens`, `bearer` or `backchannel` any
  more; rename it.
- Several `trust:` entries can't share one `resolve`; give each its own. A `resolve` that returns
  nothing now refuses the caller.
- An issuer URL written out in two files stops the API from starting. Write it once, or as
  `${profile.<name>}` in each.
- `session.create` refuses plain text for a list field; give it a list.
- Tokens signed with PS256, ES256 or EdDSA are accepted as well as RS256, and RSA keys under 2048
  bits are not. An `api-client` datasource takes `ca_file`.
- Fix: a sign-in that set a list field with `session.create` failed on a session table.
- Fix: a look-alike character in an email, such as the Kelvin sign for `k`, could match another
  person's identity row.

## 1.21.20

- The test badge, the services badge, the list of background jobs, the browser install's progress
  and the "User UI" button update at once, without a wait of up to half a second.

## 1.21.21

- When an action switches the session (`session.assume`, `session.restore`), or another person is
  picked in a project with `session:`, open pages show the new session's data at once. They used to
  show the old session's for up to 0.3 seconds.
- The "Lifecycle script failed" banner shows as soon as the script fails.

## 1.21.22

- Fix: a project that opened with no data because of a mistake in `application.yaml` or `auth.yaml`
  stayed that way after you fixed the file, until you reopened it. Saving the fix now connects it,
  under the profile you chose last. Editing `.env` by hand does not reconnect; saving through
  Project Secrets does.

## 1.21.24

- Fix: a project that opened with no data because of a mistake in a `provider/` file, or in a file
  it includes, stayed that way after you fixed it, until you reopened the project. Saving the fix
  now connects it.

## 1.21.25

- Fix: two ways past an API's `login:` sign-in. With `prompt: login` or `max_age` in a provider's
  `authorize_params`, a person still signed in at the provider could get in without a password; the
  provider must now send `auth_time`. The ID token of an earlier login could open a new session
  after `max_age` or a sign-out.
- Fix: on SurrealDB, a column left unset was read as holding a value. `session.link_identity` and
  sign-ins with several providers were refused, workflows skipped records with unset `attempts`,
  `obtain:` didn't run, changes to a row with an unset link were missing from a SQL log table, and
  a script couldn't write back a row with an unset read-only column.
- On SurrealDB, a full-access insert that leaves a `mandatory` tenant link empty is refused, and so
  is an entry that names no tenant in a log table guarded by one.

## 1.21.26

- Opening the agent panel puts the cursor in the prompt.
- Fix: on macOS, dictation and automation tools couldn't find the focused text field, in the prompt
  or anywhere else in the window.
- Fix: a screen reader couldn't open the agent's mode, model and "+" menus, and the prompt had no
  name.
- Fix: after a tool filled in a text field, typing continued at the start of the text.

## 1.21.27

- An update is installed only if its app is unaltered, signed by Vantage's developer, and the
  version you were offered. Before, a matching checksum was enough.
