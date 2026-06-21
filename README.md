# Vendora — Smart Market Management System

A full-stack web application for town councils to manage market vendors, stall allocation, and tax collection.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React.js, React Router, Recharts  |
| Backend   | Node.js, Express.js               |
| Database  | MySQL                             |
| Auth      | JWT + bcryptjs                    |

---

## Prerequisites

Make sure these are installed on your computer:

- [Node.js](https://nodejs.org) (v16 or newer)
- [MySQL](https://dev.mysql.com/downloads/) (v8 recommended)
- A terminal (Command Prompt, PowerShell, or any shell)

---

## Setup Instructions

### 1. Set Up the Database

Open MySQL and run the schema file:

```bash
mysql -u root -p < backend/database.sql
```

Or open **MySQL Workbench**, paste the contents of `backend/database.sql`, and run it.

---

### 2. Configure the Backend

Edit `backend/.env`:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password   ← change this
DB_NAME=vendora_db
JWT_SECRET=vendora_super_secret_key_change_this
```

---

### 3. Start the Backend

```bash
cd backend
npm install
npm start
```

You should see:
```
✅ Vendora backend running on http://localhost:5000
```

---

### 4. Start the Frontend

Open a **new terminal tab/window**:

```bash
cd frontend
npm install
npm start
```

The browser will open at **http://localhost:3000**

---

## Using the App

1. Go to `http://localhost:3000`
2. Click **Get Started** to create your admin account
3. Enter your name, email, password, and market name
4. Log in and start managing your market!

---

## Project Structure

```
vendora/
├── backend/
│   ├── config/
│   │   └── db.js              # MySQL connection
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── routes/
│   │   ├── auth.js            # Signup / Login
│   │   ├── dashboard.js       # Stats overview
│   │   ├── vendors.js         # Vendor CRUD
│   │   ├── stalls.js          # Stall management
│   │   ├── payments.js        # Payment recording
│   │   ├── reports.js         # Reports (daily/weekly/monthly)
│   │   └── notes.js           # Vendor notes
│   ├── database.sql           # MySQL schema
│   ├── server.js              # Express entry point
│   └── .env                   # Environment variables
│
└── frontend/
    └── src/
        ├── context/
        │   └── AuthContext.js # Auth state
        ├── pages/
        │   ├── Landing.js     # Public landing page
        │   ├── Login.js
        │   ├── Signup.js
        │   ├── Dashboard.js   # Stats + chart
        │   ├── Vendors.js     # Vendor table + CRUD
        │   ├── Stalls.js      # Stall grid/table
        │   ├── Payments.js    # Payment records
        │   ├── Reports.js     # Reports with charts
        │   └── Notes.js       # Vendor notes
        ├── components/
        │   └── Layout.js      # Sidebar layout
        └── utils/
            └── api.js         # Axios instance
```

---

## API Endpoints

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| POST   | /api/auth/signup      | Create admin account     |
| POST   | /api/auth/login       | Login                    |
| GET    | /api/dashboard        | Dashboard statistics     |
| GET    | /api/vendors          | List all vendors         |
| POST   | /api/vendors          | Add vendor               |
| PUT    | /api/vendors/:id      | Update vendor            |
| DELETE | /api/vendors/:id      | Delete vendor            |
| GET    | /api/stalls           | List all stalls          |
| POST   | /api/stalls           | Create stall             |
| DELETE | /api/stalls/:id       | Delete stall             |
| GET    | /api/payments         | List payments            |
| POST   | /api/payments         | Record payment           |
| DELETE | /api/payments/:id     | Delete payment           |
| GET    | /api/reports?type=... | Generate report          |
| GET    | /api/notes            | List notes               |
| POST   | /api/notes            | Add note                 |
| DELETE | /api/notes/:id        | Delete note              |

---

## Currency

All monetary values are in **XAF (Central African CFA franc)**.

---

## Future Enhancements (from SRS)

- [ ] Mobile application (React Native)
- [ ] Mobile money integration (MTN / Orange)
- [ ] SMS notifications for vendors
- [ ] Multi-admin support

---

Built for Cameroon's town councils. © Vendora
