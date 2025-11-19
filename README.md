# Full Stack E-Commerce Project using MERN

Live Link - [Bookztron](https://bookztron-dev-branch.netlify.app/)

## Available Scripts

# Bookify — Full Stack E‑Commerce (MERN)

Live demo: (if deployed) [Bookify](https://bookztron-dev-branch.netlify.app/)

This repository contains a React frontend and a small Express/MongoDB server used for the API and an AdminJS admin panel. The project was originally named "Bookztron" and is now referred to as **Bookify** in this workspace.

**Quick Start — Frontend**
- **Install & run**
```powershell
cd .
npm install
npm start
```
- Open `http://localhost:3000` to view the React app (Create React App).

**Server (local development)**
- The server is in the `server/` folder (Express + Mongoose + AdminJS).
- Copy environment example and set credentials:
```powershell
cd server
copy .env.example .env
# Edit .env and set ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET
notepad .env
```
- Install server deps and start:
```powershell
cd server
npm install
npm run dev
```
- Admin UI: open `http://localhost:5000/admin` and log in with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your `.env`.

**Seeding the database**
- A simple seeder that inserts sample books already exists: `server/seed.js`.
- Run it with:
```powershell
cd server
npm run seed
```
This script currently clears the `products` collection and inserts a set of sample books (10 by default).

**Using Google Books API to add books (optional)**
If you want to seed books from the Google Books API you can create a script `server/seed_google.js` that fetches results and inserts them into MongoDB. Example usage:

1) Create `server/seed_google.js` (example snippet):
```js
// sample sketch - save as server/seed_google.js
require('dotenv').config();
const axios = require('axios');
const mongoose = require('mongoose');
const Product = require('./models/Product');

async function fetchAndInsert(q = 'fiction', maxResults = 20){
   const key = process.env.GOOGLE_API_KEY; // optional
   const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=${maxResults}${key?`&key=${key}`:''}`;
   const res = await axios.get(url);
   const items = (res.data.items||[]).map((it) => {
      const info = it.volumeInfo || {};
      return {
         title: info.title || 'Unknown',
         author: (info.authors && info.authors.join(', ')) || 'Unknown',
         description: info.description || '',
         price: 9.99,
         genre: (info.categories && info.categories[0]) || 'General',
         stock: 10,
         images: [(info.imageLinks && info.imageLinks.thumbnail) || '']
      };
   });
   await Product.insertMany(items);
}

fetchAndInsert('science fiction', 20).then(()=>process.exit(0)).catch(console.error);
```

2) Run it:
```powershell
cd server
npm install axios
node seed_google.js
```

Notes:
- You can set `GOOGLE_API_KEY` in `.env` to increase quota/requests. The script above is a minimal example — you may want to add deduplication and better price parsing.
- If you'd like, I can add a ready-to-run `server/seed_google.js` and a `seed:google` npm script.

**Admin panel & users**
- AdminJS is configured in `server/admin.js`. It currently performs a simple env-based authentication using `ADMIN_EMAIL` and `ADMIN_PASSWORD`. For production consider storing hashed admin users in the database.

**UI component added**
- I added a theme toggle component at `src/components/ui/toggle-theme.tsx` (it uses `next-themes`, `lucide-react`, and `framer-motion`).
- To make `useTheme()` work, wrap the app with `ThemeProvider` from `next-themes` in `src/index.js` or `src/App.js`:
```jsx
import { ThemeProvider } from 'next-themes';

ReactDOM.render(
   <ThemeProvider attribute="class">
      <App />
   </ThemeProvider>,
   document.getElementById('root')
)
```
- If you do not have Tailwind/shadcn configured the component will still function but styling classes (e.g. `bg-muted`) require Tailwind design tokens to match the intended look. See `src/components/ui/README.md` for integration instructions.

**Developer notes & contributors**
- To contribute: fork the repo, create a branch, make changes, and open a pull request.
- Issues and feature requests: use the repository Issues tab on GitHub.

If you'd like, I can:
- add a ready-to-run `server/seed_google.js` and an npm script `seed:google`,
- wire ThemeProvider automatically into `src/index.js`, or
- scaffold Tailwind + shadcn tokens and adapt the theme toggle styles.

---
_If you want this README to include additional deployment instructions or CI/CD steps, tell me which provider (Netlify, Vercel, Heroku, etc.) and I will add them._
