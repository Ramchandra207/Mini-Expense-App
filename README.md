# Mini Expense Tracker

A full-stack MERN Expense Tracker application that helps users manage daily income and expense transactions with filtering, searching, updating, and balance calculation features.

---

# Features

* Add income and expense transactions
* Update existing transactions
* Delete transactions
* Search transactions by title
* Filter by:

  * Income/Expense
  * Category
  * Priority
  * Date
* Calculate:

  * Total Income
  * Total Expense
  * Current Balance
* Responsive UI for desktop and mobile
* Smooth animations and transitions
* Loading, empty, and error states
* MongoDB Atlas persistent storage
* Frontend and backend validation
* REST API using Express.js
* Toast notifications
* Confirmation before delete

---

# Tech Stack

Frontend:

* React.js
* Tailwind CSS
* Axios

Backend:

* Node.js
* Express.js

Database:

* MongoDB Atlas
* Mongoose

---

# Project Structure

mini-expense-tracker/

├── client/

├── server/

├── screenshots/

├── README.md

---

# Environment Variables

Create a `.env` file inside the `server` folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/mini-expense-tracker.git
```

## 2. Open Project

```bash
cd mini-expense-tracker
```

---

# Backend Setup

```bash
cd server
npm install
npm start
```

Server runs on:

```bash
http://localhost:5000
```

---

# Frontend Setup

Open new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# MongoDB Atlas Setup

1. Create account on MongoDB Atlas
2. Create cluster
3. Create database user
4. Whitelist IP address
5. Copy connection string
6. Paste inside `.env`

Example:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/expenseTracker
```

---

# API Endpoints

| Method | Endpoint              | Description          |
| ------ | --------------------- | -------------------- |
| GET    | /api/transactions     | Get all transactions |
| POST   | /api/transactions     | Create transaction   |
| PUT    | /api/transactions/:id | Update transaction   |
| DELETE | /api/transactions/:id | Delete transaction   |

---

# Validation

Frontend and backend validation includes:

* Empty title prevention
* Invalid amount prevention
* Required date validation
* Proper transaction type validation

---

# Screenshots

Add screenshots inside the `screenshots` folder.

Example:

* Dashboard
* Add Transaction
* Mobile View

---

# How AI Was Used

AI tools were used for:

* UI/UX design suggestions
* MERN architecture planning
* Debugging and error fixing
* API structure guidance
* Responsive design improvements
* Animation and styling ideas
* README documentation assistance

The project logic, integration, testing, and final implementation were completed and customized manually.

---

# Future Improvements

* Authentication system
* Monthly analytics charts
* Export transactions to PDF/Excel
* User profile management
* Dark/light mode toggle

---

# Author

Ramchandra Choudhary
