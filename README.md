# Elite Wedding Bells

International luxury matrimonial bureau website.

```
wedding-bells/
├── frontend/            React 18 + Vite + Tailwind (the website)
│   ├── public/          images, favicon
│   ├── src/
│   │   ├── components/  layout, ui, profile building blocks
│   │   ├── pages/       one file per screen (dashboard/ for the member area)
│   │   ├── layouts/     public and dashboard page shells
│   │   ├── routes/      router and route protection
│   │   ├── services/    API calls (api.js is the single HTTP entry point)
│   │   ├── context/     login state
│   │   ├── hooks/ utils/ constants/ data/ styles/
│   └── .env.example
├── backend/             Express + MongoDB (Mongoose) API
│   ├── src/
│   │   ├── config/      env checks, database connection
│   │   ├── models/      User, Profile, Shortlist, Interest
│   │   ├── routes/      URL → controller wiring
│   │   ├── controllers/ request handlers
│   │   ├── services/    search logic
│   │   ├── middleware/  login check, rate limit, uploads, errors
│   │   ├── validators/  zod input rules
│   │   └── utils/       cookies/JWT, photos, response shaping
│   ├── uploads/         profile photos (not in git: back this folder up)
│   └── .env.example
├── netlify.toml         frontend build settings
└── package.json         shortcuts that run both apps
```

## Run locally

1. `npm run install:all`
2. Backend: copy `backend/.env.example` to `backend/.env`, fill in `MONGODB_URI` (MongoDB Atlas) and `JWT_SECRET`.
3. In two terminals: `npm run dev:backend` (port 5000) and `npm run dev:frontend` (port 5173).
   Vite forwards `/api` to the backend, so the login cookie works without extra setup.

## Production notes

- **Secrets** live only in `backend/.env` or the host's environment settings. Never commit `.env`.
- Serve the website and the API on the same domain (for example Nginx: `/` → `frontend/dist`, `/api` → Node on port 5000). Keep `COOKIE_SAMESITE=lax`, run with `NODE_ENV=production`, and use https.
- Use a paid MongoDB Atlas tier (backups on), and allow only the server's IP in Atlas Network Access.
- Profile photos are stored in `backend/uploads` (or `UPLOADS_DIR`). Back it up.
- Keep the Node process alive with PM2 or systemd.
- Testing: `npm --prefix backend run seed:test` creates two verified test members (login only, no signup). Run `seed:test:remove` before launch.
- Email OTP verification is built (needs SMTP settings in production, see backend/.env.example). Not built yet: password reset by email, phone OTP, payments. Privacy Policy and Terms are placeholders.
