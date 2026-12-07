# useContext Hook

## What is useContext?

useContext is a React Hook used to access data stored inside a Context.

It allows components to consume shared state without passing props manually through intermediate components.

---

## Why use useContext?

Without useContext:

```text
App
 ↓ props
Employees
 ↓ props
EmployeeList
 ↓ props
EmployeeCard
```

Data flows through multiple components.

This creates:

```text
Prop Drilling
```

---

Using useContext:

```text
EmployeeContext
        ↓
EmployeeCard
```

The component can access data directly from Context.

---

## Syntax

```jsx
const value =
  useContext(
    ContextName
  );
```

Example:

```jsx
const { employees } =
  useContext(
    EmployeeContext
  );
```

---

## How useContext Works

Step 1:

Create Context

```jsx
const EmployeeContext =
  createContext();
```

---

Step 2:

Provide Data

```jsx
<EmployeeContext.Provider
  value={{
    employees,
  }}
>
```

---

Step 3:

Consume Data

```jsx
const { employees } =
  useContext(
    EmployeeContext
  );
```

---

## Custom Context Hook

Instead of:

```jsx
useContext(
  EmployeeContext
);
```

many developers create custom hooks.

Example:

```jsx
export const useEmployeeContext =
  () => {
    return useContext(
      EmployeeContext
    );
  };
```

Usage:

```jsx
const { employees } =
  useEmployeeContext();
```

Cleaner and more reusable.

---

## Day 6 Employee Directory Example

Before:

```jsx
<EmployeeDetails
  employees={employees}
/>
```

Employee data was passed through props.

---

After:

```jsx
const { employees } =
  useEmployeeContext();
```

EmployeeDetails accesses data directly from Context.

---

## Real World Example

Theme Context:

```jsx
const {
  theme,
  toggleTheme,
} = useThemeContext();
```

Used in:

```text
Navbar
Settings
Profile
Dashboard
```

All components share the same theme.

---

## Advantages

- Eliminates Prop Drilling
- Cleaner Components
- Direct Context Access
- Improved Maintainability
- Better Scalability

---

## When To Use

✅ Shared Application State

Examples:

```text
Theme

Authentication

Current User

Employee Data

Shopping Cart
```

---

## When Not To Use

❌ Local Component State

Examples:

```text
Form Input

Modal Open State

Tooltip State

Search Input
```

These are better handled using useState.

---

## Day 6 Implementation

The Employee Directory Application used:

```text
EmployeeContext
```

to share:

```text
employees

editingEmployee

CRUD Functions
```

Components used:

```jsx
const {
  employees,
  addEmployee,
  deleteEmployee,
  updateEmployee,
} = useEmployeeContext();
```

instead of passing props manually.

---

## Best Practices

- Create custom context hooks.
- Use Context only for shared state.
- Keep local state local.
- Avoid large "God Contexts".
- Split contexts by responsibility.

---

## Summary

- useContext consumes Context data.
- It removes the need for excessive prop passing.
- It works with Context Providers.
- Custom hooks improve readability.
- useContext is ideal for application-wide shared state.