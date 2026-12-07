# State Management Fundamentals

## What is State?

State is data that can change during the lifecycle of a React application.

React uses state to store information and automatically update the user interface whenever the state changes.

Example:

```jsx
const [count, setCount] =
  useState(0);
```

Here:

```text
count
```

is the current state value.

```text
setCount()
```

updates the state.

---

## Why Do We Need State?

Without state:

```text
Static User Interface
```

With state:

```text
Dynamic User Interface
```

Examples:

- Search Input
- Employee List
- Shopping Cart
- Login Status
- Theme Preferences

---

## Local State

Local State belongs to a single component.

Only that component can directly access and modify the state.

Example:

```jsx
const [searchTerm, setSearchTerm] =
  useState("");
```

Used inside:

```jsx
SearchBar.jsx
```

Flow:

```text
Component
    ↓
Local State
    ↓
Component UI
```

---

## Global State

Global State is shared across multiple components.

Example:

```text
Employee Data
Theme Preference
Current User
Authentication Status
```

Many components need access.

Example:

```text
EmployeeForm
EmployeeList
EmployeeCard
EmployeeDetails
```

all need:

```text
Employee Data
```

Global state becomes useful.

---

## Local State vs Global State

| Local State | Global State |
|------------|--------------|
| Single Component | Multiple Components |
| Simpler | More Complex |
| useState | Context API / Redux |
| Limited Scope | Shared Across Application |

---

## State Management Challenges

As applications grow:

```text
More Components
More State
More Data Sharing
```

Problems begin to appear.

Examples:

- Repeated State
- Duplicate Logic
- Deep Component Communication
- Difficult Maintenance

---

## Example

```text
App
 ↓
Employees
 ↓
EmployeeList
 ↓
EmployeeCard
```

Passing the same data through many components becomes difficult.

---

## What is Prop Drilling?

Prop Drilling occurs when data is passed through multiple intermediate components even though those components do not directly use it.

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

Only EmployeeCard requires the data, but every parent component must forward it.

---

## Problems Caused By Prop Drilling

- Increased Complexity
- Tight Component Coupling
- Difficult Refactoring
- Poor Maintainability

As applications become larger:

```text
Prop Drilling
```

becomes harder to manage.

---

## Solution

React provides:

```text
Context API
```

to solve shared state management problems.

Context allows components to access data directly without manually passing props through intermediate layers.

Flow:

```text
EmployeeContext
        ↓
Components
```

instead of:

```text
App
 ↓
Employees
 ↓
EmployeeList
 ↓
EmployeeCard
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
EmployeeList.jsx
      ↓
EmployeeCard.jsx
```

After:

```text
EmployeeContext
        ↓
EmployeeForm
EmployeeList
EmployeeCard
EmployeeDetails
```

---

## Best Practices

- Keep component-specific state local.
- Move shared state to Context.
- Avoid unnecessary global state.
- Minimize Prop Drilling.
- Design state ownership carefully.

---

## Summary

- State stores dynamic data.
- Local State belongs to a single component.
- Global State is shared across components.
- Complex applications require better state management strategies.
- Prop Drilling occurs when props are passed through many layers.
- Context API helps manage shared state efficiently.