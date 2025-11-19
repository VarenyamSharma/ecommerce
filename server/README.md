# Bookify Server (Local MongoDB + AdminJS)

This folder contains a minimal Express server using Mongoose and AdminJS (AdminBro) for a local admin panel.

Quickstart (Windows PowerShell):

1. Install dependencies

```powershell
cd server
npm install
```

2. Copy and edit environment file

```powershell
copy .env.example .env
# then edit .env to set ADMIN_EMAIL and ADMIN_PASSWORD
```

3. Make sure you have MongoDB running locally (default URL in `.env.example`)

4. Start server

```powershell
npm run dev
# or
npm start
```

5. Open Admin UI

Go to `http://localhost:5000/admin` and sign in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you set in `.env`.

Notes:
- The server exposes a simple `GET /api/products` endpoint as an example.
- AdminJS resources: `Product`, `User`, `Order` (Mongoose models in `server/models/`).
- This is intended as a local development admin. For production, secure sessions and credentials properly.
