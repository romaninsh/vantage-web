# Vantage 1.18

Your apps can keep files. A record can hold a photo, a scanned invoice or a PDF, a form can ask
you to pick one from your disk, and a web page can show the pictures and play the videos straight
from the database. The table's own rules decide who gets each file, as they do for its rows.

You can also watch a build happen. The building card lists the agent's plan and ticks off each
step as it finishes, and once the app has pages, the title bar shows how far along it is.

Connecting to SurrealDB, including Surreal Cloud, now takes an address, a user and a password.
And the agent can look at the web pages it builds, in a browser window you can watch.

## What's new

- A `type: binary` column stores a picture or a document in the row. In an action form, a
  `type: file` field opens the file picker, and `accept:` and `max_size:` turn away the wrong
  kind or size before anything is saved.
- An action can open a stored file in your browser with `open_url`.
- `media:` in an API puts a table's files at a web address such as `/media/thumbs/<id>`, so a page
  shows them with a plain `<img>` or `<video>`. `access: public` or `signed_in` says whether
  visitors need to sign in first. Ask the agent for public thumbnails, members-only video, draft
  uploads or a share link, and it knows how to set them up.
- The building card shows the agent's checklist and ticks it off as it goes. When a step finishes,
  it slides out under the progress label in the title bar; click the label for the whole list.
- The SurrealDB form in the connect wizard asks for the endpoint, user and password, and keeps
  them as project secrets. Vantage works out whether the user signs in at root, namespace or
  database, and if none works, the error says which ones it tried.
- Fix: saving a SurrealDB datasource in Edit Datasource no longer drops its user and password.
- Fix: a card that asks for a value you saved earlier shows it (masked if it's a secret) instead of
  an empty field.
- Fix: the progress page opened from the title bar shows over the building card.
- The agent has a browser: an incognito window it opens, clicks and screenshots while you watch,
  so it can check the web pages it builds. Vantage installs it for you, using your Chrome when you
  have it, otherwise downloading Chromium once while you read the terms.
