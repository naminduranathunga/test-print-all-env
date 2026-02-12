# Test Node Print Env

Simple Express.js application that prints all environment variables currently set on the server.

## Requirements

- Node.js (LTS recommended)
- npm

## Installation

```bash
npm install
```

## Running the app

```bash
npm start
```

By default the server runs on `http://localhost:3000`.

## Endpoints

- `GET /env`  
  Returns all environment variables as JSON.

- `GET /env-html`  
  Returns all environment variables as pretty-printed HTML.

## Setting environment variables

On Windows PowerShell, for example:

```powershell
$env:MY_VAR = "some value"
npm start
```

Then open `http://localhost:3000/env` or `http://localhost:3000/env-html` and look for `MY_VAR`.

