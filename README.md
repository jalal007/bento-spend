# 🚀 BentoSpend — Smart Expense Tracker

A modern Expense Management Dashboard built with **React JS**. Users can create, edit, delete, search, filter, sort and manage expense dynamically while the expenses Summary updates in real time.

---

## 📸 Demo / Screenshot

Live link: https://bentospend-jalal.vercel.app/

![BentoSpend Dashboard](./screenshot.png)

---

## ✨ Features

### Expense Management

- Create new expense
- Edit existing expense
- Delete expense
- Clear form
- Field level validation

### Validation

- Required field validation
- Valid URL validation
- Target Budget validation
- Error message beside each field

### Search, Sort & Filter

- Search by expense Title
- Case insensitive search
- Filter by Category
- Sort by Date (New / Old)
- Sort by Amount (Low-High / High-Low)
- All operations work together

### Dashboard Summary

- Total expenses
- Total entries
- Monthly budget target
- Expenses overview
- Auto updates after every change

---

## 🛠 Technologies

- React JS
- JavaScript (ES6+)
- Tailwind CSS
- Vite

---

## 📁 Folder Structure

```text
src/
├── components/
│ ├── Header.jsx
│ ├── expenseSummary.jsx
│ ├── expenseForm.jsx
│ ├── SearchBar.jsx
│ ├── FilterBar.jsx
│ ├── expenseList.jsx
│ ├── expenseCard.jsx
│ └── EmptyState.jsx
|
├── config/
│ ├── categoryConfig.js
|
├── context/
│ ├── ExpenseContext.jsx
|
├── data/
│ ├── data.js
|
├── reducer/
│ ├── expenseReducer.js.js
|
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Installation

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production:

```bash
npm run build
```

---

## 🎯 Requirements Covered

- Create expense
- Edit expense
- Delete expense
- Field Level Validation
- Budget Validation
- Clear Form
- Search
- Sort
- Category Filter
- Not Found UI
- Dynamic expense Summary

---

## 👨‍💻 Author

**Jalal Ahamad**
Frontend Developer
