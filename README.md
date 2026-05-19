# 💸 Mini Expense Tracker (MERN)

A modern, responsive full-stack expense tracker built with **MongoDB Atlas, Express.js, React.js, and Node.js**. Add, edit, search, and filter income & expense transactions while the app automatically calculates totals and current balance.

---

## ✨ Features

- Dashboard with animated summary cards (Income / Expense / Balance)
- Add, edit, delete transactions with confirmation
- Search by title; filter by type, category, priority, date range
- Light & dark theme with smooth transitions
- Responsive UI (mobile + desktop), card & table layouts
- Loading / empty / error states everywhere
- Toast notifications for every action
- Sorted newest-first
- Full server-side validation with `express-validator`
- Clean MVC backend (models / routes / controllers / middleware / config)

---

## 🛠 Tech Stack

| Layer    | Tech                                            |
|----------|-------------------------------------------------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, Axios, React Router, react-hot-toast, lucide-react |
| Backend  | Node.js, Express, Mongoose, express-validator, dotenv, cors, morgan |
| Database | MongoDB Atlas                                   |

---

## 📁 Folder Structure

```
mini-expense-tracker/
├── backend/
│   ├── config/db.js
│   ├── controllers/transactionController.js
│   ├── middleware/{errorMiddleware,validateTransaction}.js
│   ├── models/Transaction.js
│   ├── routes/transactionRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/   # Navbar, SummaryCards, TransactionForm, TransactionList, Filters, States
    │   ├── pages/        # Dashboard, Transactions, AddTransaction, EditTransaction, NotFound
    │   ├── context/      # ThemeContext
    │   ├── hooks/        # useTransactions
    │   ├── services/     # api.js (axios)
    │   ├── utils/        # format.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    ├── package.json
    └── .env.example
```

---

## 🚀 Installation

### 1. Clone & install

```bash
git clone <your-repo-url> mini-expense-tracker
cd mini-expense-tracker

# Backend
cd backend
npm install
cp .env.example .env   # then edit values

# Frontend
cd ../frontend
npm install
cp .env.example .env
```

### 2. MongoDB Atlas setup

1. Create a free account at https://www.mongodb.com/atlas
2. Create a new cluster (M0 free tier is fine)
3. Database Access → Add a new user with password
4. Network Access → Add IP `0.0.0.0/0` (or your IP)
5. Cluster → **Connect** → **Drivers** → copy the connection string
6. Paste it into `backend/.env` as `MONGO_URI`, replacing `<user>` / `<password>` and adding `/expense-tracker` before the `?`

### 3. Environment variables

**backend/.env**
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/expense-tracker?retryWrites=true&w=majority
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
```

### 4. Run locally

```bash
# Terminal 1 — backend
cd backend
npm run dev          # http://localhost:5000

# Terminal 2 — frontend
cd frontend
npm run dev          # http://localhost:5173
```

---

## 🔌 API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint              | Description                           |
|--------|-----------------------|---------------------------------------|
| GET    | `/transactions`       | List all (supports `search`, `type`, `category`, `priority`, `status`, `startDate`, `endDate`) — returns data + totals |
| GET    | `/transactions/:id`   | Get a single transaction              |
| POST   | `/transactions`       | Create a transaction                  |
| PUT    | `/transactions/:id`   | Update a transaction                  |
| DELETE | `/transactions/:id`   | Delete a transaction                  |

### Transaction shape

```json
{
  "title": "Grocery shopping",
  "description": "Weekly groceries",
  "amount": 84.50,
  "type": "expense",
  "date": "2025-05-19",
  "category": "Food",
  "priority": "medium",
  "status": "completed"
}
```

---

## 🖼 Screenshots

> _Add screenshots to a `/screenshots` folder and reference them here._

- `screenshots/dashboard.png` — Dashboard view
- `screenshots/transactions.png` — Transactions list with filters
- `screenshots/add.png` — Add / edit form
- `screenshots/dark.png` — Dark mode

---

## 📜 License

MIT — free to use and modify.
