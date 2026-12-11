# NOTSIFY

A lightweight, zero-dependency study notes and quick reminder web app built with Node.js and vanilla HTML/CSS/JS.

## Features

- Create notes with **title**, **category** (`GSoC`, `Study`, `Task`, `Idea`), **priority**, and optional details.
- Pin important notes, mark notes complete/incomplete, and delete notes.
- Real-time search and status filters (`All`, `Pinned`, `Active`, `Done`).
- Dark and light theme toggle persisted in browser `localStorage`.
- Dependency-free Node.js HTTP server (`server.js`) binding to `PORT` with a `/health` endpoint.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer (no `npm install` step required).

## Run Locally

```bash
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

To run on a custom port:

```bash
PORT=4000 node server.js
```

## Run Tests

```bash
npm test
```

## Project Structure

```text
NOTSIFY/
├── public/
│   └── index.html      # Responsive self-contained NOTSIFY UI
├── test/
│   └── server.test.js  # Automated HTTP and helper tests (node:test)
├── .gitignore
├── package.json
├── README.md
└── server.js           # Zero-dependency Node.js HTTP server
```
