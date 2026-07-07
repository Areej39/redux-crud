# Redux CRUD App

A simple CRUD (Create, Read, Update, Delete) application built with React and Redux Toolkit. This project allows users to manage a list of users by creating, editing, and deleting records through a clean and responsive interface.

## Features

- Create new users
- Edit existing users
- Delete users
- View all users in a table
- Form validation for name and email
- Responsive UI built with Tailwind CSS
- State management using Redux Toolkit
- Routing with React Router DOM
- UI components built with shadcn/ui

## Technologies Used

- React
- Redux Toolkit
- React Redux
- React Router DOM
- Tailwind CSS
- shadcn/ui
- Lucide React
- Vite

## Project Structure

```
redux-crud/
│── public/
│── src/
│   ├── components/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AddUser.jsx
│   │   ├── EditUser.jsx
│   │   └── NotFound.jsx
│   ├── redux/
│   │   └── UserReducer.jsx
│   ├── store/
│   │   └── store.jsx
│   ├── Data.jsx
│   ├── App.jsx
│   └── main.jsx
│
├── screenshot.png
├── package.json
├── vite.config.js
└── README.md
```

## Installation

Clone the repository

```bash
git clone https://github.com/Areej39/redux-crud.git
```

Navigate to the project folder

```bash
cd redux-crud
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

## Screenshot

![Application Screenshot](screenshot.png)

## Validation

### Name

- Required
- Minimum 5 characters
- Maximum 15 characters

### Email

- Required
- Valid email format

## Available Scripts

```bash
npm run dev
```

Runs the application in development mode.

```bash
npm run build
```

Builds the application for production.

```bash
npm run preview
```

Previews the production build locally.

## Future Improvements

- Persist data using Local Storage
- Search users
- Sort users
- Pagination
- User profile page
- Toast notifications instead of inline messages
- Confirmation dialog before deleting a user

## Author

**Areej Fatima**

GitHub: https://github.com/Areej39

---

## Live Demo

https://redux-crud-areej39.netlify.app/
