# Radin AI

A Persian, responsive AI chat web app built with Node.js, Express, and an OpenAI-compatible API.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`
3. Set environment variables:
   - `AI_API_KEY` — secret API key
   - `AI_MODEL` — model identifier supported by your provider
   - `AI_BASE_URL` — optional API base URL for an OpenAI-compatible provider
4. Run `npm start`
5. Open `http://localhost:3000`

## Deploy on Render

1. Upload this project to a private GitHub repository.
2. In Render, create a **Web Service** and connect the repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables in Render's Environment settings:
   - `AI_API_KEY`
   - `AI_MODEL`
   - `AI_BASE_URL` only if your provider requires a custom base URL
6. Deploy. Render assigns a temporary `onrender.com` address.
7. Add `radinai.com` later in Render's custom-domain settings and configure the DNS records at the domain registrar.

Never put the API key in `public/index.html`, GitHub, or a message/chat. Ask a parent/guardian to help with paid services and domain registration. Do not publish until the API provider, costs, and privacy terms are understood.

## Notes

- The app includes basic rate limiting and server-side API key handling.
- Chat history currently lives only in the open browser tab; persistent accounts and saved conversations are not implemented yet.
- The API must be compatible with the OpenAI Chat Completions format.
