# CM395 Flash 1

A small ready-to-run rule/knowledge-based assistant with a premium chat frontend.

Important: this is not a trained LLM. Version 1 uses a small built-in knowledge base and simple rules. It is intentionally structured so you can replace the response engine later.

## Run

1. Install Node.js.
2. Open this folder in a terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open `http://localhost:3951`

## Files

- `server.js` — backend and basic response engine
- `public/index.html` — interface
- `public/style.css` — design
- `public/app.js` — chat behavior and local history

## Extend knowledge

Edit the `knowledge` array in `server.js`.

## Next version

CM395 Flash 2 can replace the rule engine with a real local ML/LLM model or an external model API while keeping the frontend.
