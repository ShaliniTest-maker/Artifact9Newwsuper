# Artifact9Newwsuper

A minimal [Node.js](https://nodejs.org/) tutorial server built with the [Express.js](https://expressjs.com/) web framework. It exposes two plain-text HTTP `GET` endpoints.

## Prerequisites

- [Node.js](https://nodejs.org/) **>= 18** (Express 5 requires Node.js 18 or higher)
- npm (bundled with Node.js)

## Install

```bash
npm install
```

This installs the project's only runtime dependency, `express`.

## Run

```bash
npm start
```

The server starts and listens on `http://localhost:3000` by default. Set the `PORT` environment variable to override the port (e.g. `PORT=8080 npm start`).

## Endpoints

| Method | Path             | Response       |
|--------|------------------|----------------|
| GET    | `/`              | `Hello world`  |
| GET    | `/good-evening`  | `Good evening` |

### Example

```bash
curl http://localhost:3000/
# -> Hello world

curl http://localhost:3000/good-evening
# -> Good evening
```
