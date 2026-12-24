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
