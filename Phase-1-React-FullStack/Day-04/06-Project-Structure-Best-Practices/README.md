# Project Structure Best Practices

## Why Project Structure Matters?

As React applications grow, keeping all files in a single folder becomes difficult to manage.

A proper project structure improves:

- Readability
- Maintainability
- Scalability
- Team Collaboration

---

## Recommended React Structure

```text
src
│
├── components
│
├── pages
│
├── data
│
├── services
│
├── utils
│
├── assets
│
├── App.jsx
│
└── main.jsx
```

---

## Components Folder

Contains reusable UI components.

Examples:

```text
Header
Navbar
SearchBar
EmployeeCard
EmployeeList
EmployeeForm
```

Characteristics:

- Reusable
- Independent
- Small UI building blocks

Example:

```jsx
<EmployeeCard />
```

can be reused across different pages.

---

## Pages Folder

Contains screen-level components.

Examples:

```text
Home
Employees
EmployeeDetails
```

Each page is usually connected to a route.

Example:

```text
/
Home

/employees
Employees

/employee/:id
EmployeeDetails
```

---

## Data Folder

Contains mock data or static data.

Example:

```text
employees.js
```

```jsx
const employees = [
  {
    id: 1,
    name: "Harsha"
  }
];
```

Useful during development before APIs are available.

---

## Services Folder

Contains API-related logic.

Example:

```text
services
│
└── employeeService.js
```

Example:

```jsx
export const getEmployees = () => {
  return fetch("/api/employees");
};
```

Benefits:

- Keeps API logic separate
- Reusable across multiple pages
- Easier testing

---

## Utils Folder

Contains reusable helper functions.

Examples:

```text
formatDate.js

generateId.js

validateEmail.js
```

Example:

```jsx
export const validateEmail = (
  email
) => {
  return email.includes("@");
};
```

Benefits:

- Avoids duplicate code
- Reusable across application

---

## Assets Folder

Stores application assets.

Examples:

```text
images
icons
logos
svg files
```

Example:

```text
hero.png

company-logo.svg
```

---

## Environment Variables

Used for configuration values.

Example:

```text
API URLs
Keys
Application Settings
```

File:

```text
.env
```

Example:

```env
VITE_API_URL=https://api.example.com
```

Access:

```jsx
import.meta.env.VITE_API_URL
```

Benefits:

- Keeps configuration separate
- Easier deployment across environments

---

## Day 4 Project Structure

Employee Directory Application:

```text
src
│
├── components
│   ├── Navbar
│   ├── SearchBar
│   ├── EmployeeCard
│   ├── EmployeeList
│   ├── EmployeeForm
│   ├── Loading
│   └── NoData
│
├── pages
│   ├── Home
│   ├── Employees
│   └── EmployeeDetails
│
├── data
│   └── employees.js
│
├── styles.css
│
├── App.jsx
│
└── main.jsx
```

---

## Benefits of Good Project Structure

- Easier navigation
- Cleaner code organization
- Faster debugging
- Better scalability
- Industry-standard development practices

---

## Summary

- Components contain reusable UI elements.
- Pages represent application screens.
- Services handle API logic.
- Utils contain helper functions.
- Assets store images and static resources.
- Environment Variables manage configuration.
- A structured application is easier to maintain and scale.