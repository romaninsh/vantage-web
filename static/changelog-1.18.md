# Vantage 1.18

Records can hold files. A `type: binary` column stores a picture or a document in the database
row, an action form with a `type: file` field lets you pick one from disk, and a row action can
open the stored file in your browser. Web pages show images and video from media routes, paths
the API declares, each file checked by its table's rules.

## What's new

- `type: file` form fields: a Choose… button opens the system file picker, and `accept:` and
  `max_size:` refuse the wrong kind or size before anything is uploaded.
- An action can open a stored file in the browser with `open_url`, through a short-lived signed
  link.
- `media:` in an API serves a binary column at a path such as `/media/thumbs/<id>`, so a web page
  shows images and video with a plain `src`. The table's own rules decide who gets each file, and
  `access: public` or `signed_in` says whether visitors need to sign in.
- Web pages send the signed-in session to media routes as a cookie, set after sign-in with
  `POST /v1/session/cookie`. The agent's skills and FAQ cover public thumbnails, paid video,
  drafts and share links.

## 1.18.3

- The building card lists the steps from the agent's progress file and ticks them off as it goes.
  Once the app has pages, each finished step plays out in a drawer under the title bar's progress
  label; click the label to see the whole checklist.
- Fix: the progress page opened from the title bar now shows over the building card.

## 1.18.2

- SurrealDB connects with an endpoint, a user and a password: with no `auth_level`, Vantage finds
  whether the user signs in at root, namespace or database. A refused sign-in names the levels
  tried, or the `auth_level` to change.
- The connect wizard's SurrealDB "Already running" form asks for Endpoint, User, Password,
  Namespace and Database (`main` / `main`), and writes a file that connects.
- The connect wizard saves credentials as profile secrets (`${secret.<name>}`) for every driver.
- The SurrealDB skill covers SurrealDB 4.x and Surreal Cloud (Earth), and loads schema over
  WebSocket.
- Fix: saving a SurrealDB datasource in Edit Datasource no longer drops its user, password, token
  or `auth_level`.
- Fix: a card that asks for a value you saved before shows it (masked if secret) instead of an
  empty field.
