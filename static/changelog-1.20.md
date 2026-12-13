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
