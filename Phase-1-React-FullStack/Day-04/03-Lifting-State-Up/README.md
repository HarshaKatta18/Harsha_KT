# Lifting State Up

## What is Lifting State Up?

Lifting State Up is the process of moving state from a Child Component to a common Parent Component when multiple components need access to the same data.

Instead of maintaining separate copies of data in different components, React recommends keeping a single source of truth.

---

## Why Do We Need It?

Consider:

```text
Employees Page
Employee Details Page
```

Both components need access to employee data.

If employee state is stored only in Employees Component:

```text
Employees Component
│
└── employees state
```

Employee Details Component cannot access it.

---

## Solution

Move the state to the nearest common Parent Component.

Example:

```text
App
│
├── Employees
│
└── EmployeeDetails
```

Store employee state inside:

```text
App Component
```

and pass it to both components using Props.

---

## Before Lifting State Up

```text
Employees
│
└── employees state
```

Problems:

- State is local to Employees Component
- Other components cannot access it
- Data duplication may occur

---

## After Lifting State Up

```text
App
│
├── employees state
│
├── Employees
│
└── EmployeeDetails
```

Benefits:

- Single Source of Truth
- Shared Data
- Easier State Management
- Better Component Communication

---

## Day 4 Example

Before:

```jsx
function Employees() {
  const [employees, setEmployees] =
    useState([]);
}
```

After:

```jsx
function App() {
  const [employees, setEmployees] =
    useState([]);
}
```

Then pass:

```jsx
<Employees employees={employees} />
```

```jsx
<EmployeeDetails
  employees={employees}
/>
```

---

## Advantages

- Shared state between multiple components
- Prevents inconsistent data
- Easier debugging
- Preferred React pattern

---

## Summary

- Lift state when multiple components need the same data.
- Move state to the nearest common Parent Component.
- Maintain a single source of truth.
- Pass state and state-updating functions using Props.