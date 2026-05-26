# SmartBudget - Budget Tracker App

## Project Structure
```
budget-tracker/
├── backend/          ← Node.js + Express + MySQL API
│   ├── config/       ← Database connection
│   ├── controllers/  ← Business logic
│   ├── middleware/   ← JWT auth middleware
│   ├── routes/       ← API routes
│   ├── .env          ← Environment variables (edit this!)
│   └── server.js     ← Entry point
└── frontend/         ← React.js app
    └── src/
        ├── components/  ← Sidebar, TopBar
        ├── pages/       ← All pages
        ├── App.js
        ├── api.js       ← Axios config
        └── index.css    ← Global styles
```

## Setup Instructions

### 1. Edit backend/.env
Replace `your_mysql_password` with your actual MySQL password.

### 2. Create MySQL Database
Run this SQL in MySQL Workbench:
```sql
CREATE DATABASE budget_tracker;
USE budget_tracker;

CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(100) NOT NULL UNIQUE, password VARCHAR(255) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE categories (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, name VARCHAR(100) NOT NULL, type ENUM('income', 'expense') NOT NULL, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE transactions (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, category_id INT, title VARCHAR(100) NOT NULL, amount DECIMAL(10,2) NOT NULL, type ENUM('income', 'expense') NOT NULL, date DATE NOT NULL, note TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL);
CREATE TABLE budgets (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, category_id INT, amount DECIMAL(10,2) NOT NULL, month VARCHAR(7) NOT NULL, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE);
```

### 3. Install & Run Backend
```bash
cd backend
npm install
npm run dev
```

### 4. Install & Run Frontend
```bash
cd frontend
npm install
npm start
```

### 5. Open in browser
Go to http://localhost:3000
