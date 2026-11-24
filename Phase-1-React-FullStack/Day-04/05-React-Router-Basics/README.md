# React Router Basics

## What is React Router?

React Router is a library used for navigation between different pages in a React application.

Unlike traditional websites, React Router allows navigation without refreshing the browser.

This helps create Single Page Applications (SPA).

---

## Why React Router?

Without React Router:

```text
One Large Page
```

With React Router:

```text
/
Home

/employees
Employee List

/employee/1
Employee Details
```

Applications become easier to organize and scale.

---

## Installation

```bash
npm install react-router-dom
```

---

## BrowserRouter

BrowserRouter enables routing for the React application.

Example:

```jsx
<BrowserRouter>
  <App />
</BrowserRouter>
```

Usually it wraps all application routes.

---

## Routes

Routes acts as a container for all Route components.

Example:

```jsx
<Routes>
  <Route />
</Routes>
```

---

## Route

Route maps a URL path to a component.

Example:

```jsx
<Route
  path="/employees"
  element={<Employees />}
/>
```

When the user visits:

```text
/employees
```

React renders:

```jsx
<Employees />
```

---

## Link

Link is used for navigation between pages.

Example:

```jsx
<Link to="/employees">
  Employees
</Link>
```

Benefits:

- No browser refresh
- Faster navigation
- Preserves application state

---

## Route Parameters

Dynamic values can be passed through URLs.

Example:

```jsx
<Route
  path="/employee/:id"
  element={<EmployeeDetails />}
/>
```

URLs:

```text
/employee/1

/employee/2

/employee/101
```

All use the same component.

---

## useParams

useParams retrieves route parameters.

Example:

```jsx
const { id } = useParams();
```

If URL is:

```text
/employee/5
```

then:

```jsx
id = 5
```

---

## Day 4 Example

Employee Directory Application:

```text
Home Page
      ↓
Employees Page
      ↓
Employee Details Page
```

Routes:

```text
/
Home

/employees
Employee List

/employee/:id
Employee Details
```

---

## Advantages

- Multi-page UI
- Better Navigation
- Dynamic URLs
- Cleaner Application Structure
- Improved User Experience

---

## Summary

- React Router enables page navigation in React.
- BrowserRouter enables routing.
- Route maps URLs to components.
- Link navigates without refreshing the page.
- useParams reads values from the URL.
- Route Parameters allow dynamic pages.