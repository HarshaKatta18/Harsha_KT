# Context API

## What is Context API?

Context API is a built-in React feature used to share data across multiple components without passing props manually through every level of the component tree.

Context helps solve the problem of Prop Drilling.

---

## Why Do We Need Context API?

Consider the following component hierarchy:

```text
App
 ↓
Employees
 ↓
EmployeeList
 ↓
EmployeeCard
```

If EmployeeCard needs employee data:

```jsx
<App employees={employees} />
```

The same data must be passed through every intermediate component.

This becomes difficult to maintain as applications grow.

---

## Prop Drilling

Prop Drilling occurs when props are passed through components that do not directly use them.

Example:

```text
App
 ↓ employees
Employees
 ↓ employees
EmployeeList
 ↓ employees
EmployeeCard
```

Only EmployeeCard requires the data, but every component forwards it.

---

## Context API Solution

Instead of passing props manually:

```text
EmployeeContext
         ↓
EmployeeCard
```

Any component can access shared data directly.

Flow:

```text
Provider
     ↓
Context
     ↓
Consumer
```

---

## Core Concepts

### Context

A shared storage area for data.

Created using:

```jsx
createContext()
```

Example:

```jsx
const EmployeeContext =
  createContext();
```

---

### Provider

A Provider supplies data to the component tree.

Example:

```jsx
<EmployeeContext.Provider>
```

Components wrapped inside the Provider can access shared data.

---

### Consumer

Consumes data from Context.

Typically done using:

```jsx
useContext()
```

rather than the older Consumer component.

---

## Creating Context

Example:

```jsx
import {
  createContext,
} from "react";

export const EmployeeContext =
  createContext();
```

---

## Creating a Provider

Example:

```jsx
<EmployeeContext.Provider
  value={{
    employees,
  }}
>
  {children}
</EmployeeContext.Provider>
```

The value prop contains the data being shared.

---

## Accessing Context

Any component inside the Provider can access:

```jsx
const { employees } =
  useContext(
    EmployeeContext
  );
```

---

## Day 6 Employee Directory Example

Before:

```text
App.jsx
      ↓
employees
      ↓
Employees.jsx
      ↓
EmployeeDetails.jsx
```

After:

```text
EmployeeContext
        ↓
Employees.jsx

EmployeeContext
        ↓
EmployeeDetails.jsx
```

No props required.

---

## Real World Use Cases

Context API is commonly used for:

```text
Theme Management

Authentication

Current User

Language Selection

Shopping Cart

Application Settings

Employee Data
```

---

## Advantages

- Reduces Prop Drilling
- Easier State Sharing
- Cleaner Components
- Better Code Organization
- Built Into React

---

## Limitations

For extremely large applications:

```text
Redux
Redux Toolkit
MobX
```

may provide more advanced state management capabilities.

However, Context API is sufficient for small and medium-sized applications.

---

## Best Practices

- Use Context only for shared state.
- Avoid putting all state into a single context.
- Create separate contexts for separate concerns.
- Keep local state local whenever possible.

---

## Day 6 Implementation

Employee Directory Application:

```text
EmployeeContext.jsx
```

Stored:

```text
employees

editingEmployee

CRUD Operations
```

Shared Across:

```text
EmployeeForm

EmployeeList

EmployeeCard

EmployeeDetails
```

---

## Summary

- Context API allows components to share data directly.
- It helps avoid Prop Drilling.
- Context consists of a Context object and a Provider.
- Components consume Context using useContext().
- Context is ideal for application-wide shared state.