# 💰 Bento Spend

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

A modern and responsive **expense management application** built with React.js and Tailwind CSS.

Bento Spend allows users to manage their daily expenses with CRUD operations, search, category filtering, sorting, dynamic category styling.

---

## 🧠 Mind Map

```text
                         ┌─────────────────────┐
                         │     Bento Spend     │
                         │  Expense Management │
                         └──────────┬──────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
          Dashboard              Expenses             UI / UX
              │                     │                     │
       ┌──────┼──────┐       ┌──────┼──────┐       ┌─────┼─────┐
       │      │      │       │      │      │       │     │     │
    Summary Categories Search  Add   Edit  Delete  Responsive States
       │      │      │       │      │      │       │     │     │
     Total  Dynamic  Filter  Form   Update Remove  Mobile Empty
    Expense  Styles  Sort                            Tablet Not Found
                                                     Desktop
                                    │
                             State Management
                                    │
                              ┌─────┴─────┐
                              │           │
                           Context     useReducer
                              │           │
                              └─────┬─────┘
                                    │
                              Centralized State
```

---

## 📁 Folder Structure

```text
bento-spend/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── ExpenseItem.jsx
│   │   ├── ExpenseList.jsx
│   │   ├── ExpenseModal.jsx
│   │   ├── FilterBar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── EmptyState.jsx
│   │   └── NotFoundState.jsx
│   │
│   ├── config/
│   │   └── categoryConfig.js
│   │
│   ├── context/
│   │   └── ExpenseContext.jsx
│   │
│   ├── reducer/
│   │   └── expenseReducer.js
│   │
│   ├── data.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── screenshots/
│   └── bento-spend.png
│
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 📖 Short Description

**Bento Spend** is a React-based expense tracking application designed to provide a simple and intuitive way to manage personal expenses.

Users can add, edit, and delete expenses, while also searching, filtering, and sorting expense records. The application provides dynamic category-based icons & styling, displays meaningful UI states when there is no data or when no matching result is found.

The project focuses on practicing **modern React concepts**, reusable component architecture, centralized state management, form handling, conditional rendering, and responsive UI development.

---

## 📸 Screenshot / Demo

### Screenshot

![Bento Spend Dashboard](./screenshots/bento-spend.png)

### Live Demo

🔗 **Live Demo:** https://bentospend-jalal.vercel.app/

### GitHub Repository

🔗 **Repository:** https://github.com/jalal007/bento-spend

---

## ✨ Features

### 💳 Expense Management

- Add new expenses
- Edit existing expenses
- Delete expenses
- View expense details
- Form validation

### 🔍 Search & Filtering

- Search expenses
- Filter expenses by category
- Sort expense records
- Reset filters and search
- Dynamically update the expense list

### 🏷️ Category Management

Each expense category has its own:

- Icon
- Text color
- Background color
- Visual styling

Category information is maintained through a centralized configuration instead of repeating conditional UI logic.

### 📊 Expense Summary

The application provides an overview of expense data, including:

- Total expenses
- Number of expense entries
- Category-based information

### 📭 UI States

The application handles different data states separately:

**Empty State**

Displayed when there are no expenses available.

**Not Found State**

Displayed when expenses exist but the current search/filter criteria produce no matching results.

### 📱 Responsive Design

The interface is optimized for:

- Mobile
- Tablet
- Desktop

---

## 🛠️ Technologies Used

- **React.js**
- **JavaScript (ES6+)**
- **Tailwind CSS**
- **Context API**
- **useReducer**
- **Vite**
- **HTML5**
- **CSS3**

---

## ⚙️ Installation

### Prerequisites

Make sure the following are installed on your system:

- [Node.js](https://nodejs.org/)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/jalal007/bento-spend.git
```

### 2. Navigate to the project directory

```bash
cd bento-spend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local URL provided by Vite.

### 5. Build for production

```bash
npm run build
```

### 6. Preview production build

```bash
npm run preview
```

---

## 🚀 Usage Guide

### Add an Expense

1. Click the **Add Expense** button.
2. Enter the expense title.
3. Enter the amount.
4. Select a category.
5. Select the date.
6. Add an optional note.
7. Submit the form.

The new expense will be added to the expense list.

### Edit an Expense

1. Find the expense you want to modify.
2. Click the **Edit** button.
3. Update the required information.
4. Submit the form.

The existing expense will be updated.

### Delete an Expense

1. Find the expense you want to remove.
2. Click the **Delete** button.
3. Confirm the deletion.

The expense will be removed from the list.

### Search Expenses

Use the search field to find expenses based on the available expense information.

### Filter Expenses

Select a category from the category filter to display only expenses belonging to that category.

### Sort Expenses

Use the sorting option to organize expenses according to the available sorting criteria, such as:

- Date
- Amount

### Reset

Use the reset option to clear the active search/filter/sort settings and return to the complete expense list.

---

## 🤝 Contribution

Contributions are welcome.

If you would like to improve this project:

### 1. Fork the repository

Click the **Fork** button on GitHub.

### 2. Clone your fork

```bash
git clone https://github.com/jalal007/bento-spend.git
```

### 3. Create a feature branch

```bash
git checkout -b feature/your-feature-name
```

### 4. Make your changes

Implement your feature or fix.

### 5. Commit your changes

```bash
git add .
git commit -m "Add: your feature description"
```

### 6. Push the branch

```bash
git push origin feature/your-feature-name
```

### 7. Create a Pull Request

Open a Pull Request from your branch to the project's main branch.

### Contribution Guidelines

Please:

- Keep components reusable.
- Follow the existing project structure.
- Use meaningful variable and function names.
- Avoid unnecessary duplication.
- Keep UI and state-management logic organized.
- Test your changes before submitting a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute this project according to the terms of the license.

---

## 🙏 Credits / References

### UI & Design Inspiration

The project UI was developed with inspiration from modern expense-management dashboard patterns and Bento-style interface design.

### Technologies & Documentation

- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Vite Documentation](https://vite.dev/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

### Icons

Icons used in the application are based on the project's category configuration and UI requirements.

---

## 👨‍💻 Author

**Jalal Ahamad**

Senior Frontend Developer

**Frontend:** React.js · Vue.js · JavaScript · Tailwind CSS

---

⭐ If you like this project, consider giving it a **star** on GitHub.
