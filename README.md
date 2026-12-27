# Roomline — real-time chat

Original Socket.IO/Express demo with named rooms, online member presence, a bounded chat history and a responsive browser client. No copied code or external assets. AI-assisted portfolio starter.

## Run
Node.js 20+; run `npm install`, `npm start`, and open http://localhost:3000 in two windows. Join the same room to exchange messages. `npm test` runs domain tests without dependencies.

## Design
- Socket events: join (ack with history), message (ack), presence.
- Membership is checked server-side; message size and send frequency are bounded.
- DOM text rendering prevents message HTML injection.
- Rooms are in-memory and vanish after the last participant leaves.
- This localhost demo is deliberately unauthenticated. A production version needs identity, access control, durable storage, moderation, TLS, stronger abuse defenses, and a shared Socket.IO adapter.

## Continuous integration

[![CI](https://github.com/may786/realtime-chat-application/actions/workflows/ci.yml/badge.svg)](https://github.com/may786/realtime-chat-application/actions/workflows/ci.yml)

The GitHub Actions workflow is configured for pushes, pull requests and manual runs. To reproduce the automated verification locally after satisfying the setup prerequisites:

```sh
npm install && npm test
```

A configured workflow is not evidence that a run succeeded; check the Actions tab for the latest result. This repository is a portfolio demonstration, not a production deployment.
