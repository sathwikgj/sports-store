## Gunjosa (React + Node + MongoDB)

This repo now contains a new **Gunjosa** full-stack app:
- **Node/Express API** in `server/` (MongoDB via Mongoose)
- **React (Vite + TS + Tailwind)** in `client/` (dark-mode-first, unique neon + grid UI)

Your older static frontend (`gunjosa store.html`, `gunjosajs.js`, `gunjosastyling.css`) and Python backend (`backend/`) are still in the repo for reference.

### Prerequisites
- Node.js (18+ recommended)
- MongoDB (local or Atlas)

### 1) Configure MongoDB
Create `server/.env` (copy from `server/.env.example`) and set your Mongo connection string:

```powershell
cd D:\storebygunjosa
Copy-Item server\.env.example server\.env
notepad server\.env
```

Set:
- `MONGODB_URI=...` (your MongoDB URI)

### 2) Install dependencies

```powershell
cd D:\storebygunjosa
npm install
```

### 3) Start the API

```powershell
npm run dev -w server
```

API: `http://localhost:8080/api/health`

### 4) Ingest products (external APIs → MongoDB)

```powershell
npm run seed:ingest -w server
```

You can also trigger ingest from the UI via **Refresh products**, or by calling:
- `POST /api/admin/ingest`

### 5) Start the React app

```powershell
npm run dev -w client
```

Open `http://localhost:5173`

### API endpoints (Node)
- `GET /api/health`
- `GET /api/products?q=&sport=&category=&brand=&page=&limit=`
- `GET /api/products/:id`
- `POST /api/admin/ingest` (demo endpoint; we can secure it later)





