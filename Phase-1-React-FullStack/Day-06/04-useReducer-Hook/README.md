# useReducer Hook

## What is useReducer?

useReducer is a React Hook used for managing complex state logic.

It provides a more structured approach to state management compared to useState.

Syntax:

```jsx
const [state, dispatch] =
  useReducer(
    reducer,
    initialState
  );
```

---

## Why useReducer?

For simple state:

```jsx
const [count, setCount] =
  useState(0);
```

useState is sufficient.

---

As applications grow:

```text
Multiple State Updates

Complex Business Logic

CRUD Operations

Shopping Carts

Authentication
```

Managing state becomes difficult.

useReducer helps organize state updates in a single place.

---

## Core Concepts

### State

Current application data.

Example:

```js
const employees = [];
```

---

### Action

Describes what happened.

Example:

```js
{
  type: "ADD_EMPLOYEE"
}
```

---

### Payload

Contains data required for the action.

Example:

```js
{
  type: "ADD_EMPLOYEE",

  payload: employee
}
```

---

### Reducer

A function responsible for updating state.

Example:

```jsx
function reducer(
  state,
  action
) {

}
```

Reducer receives:

```text
Current State

Action
```

and returns:

```text
New State
```

---

### Dispatch

Dispatch sends actions to the reducer.

Example:

```jsx
dispatch({
  type: "DELETE_EMPLOYEE",
  payload: id,
});
```

---

## Flow Of useReducer

```text
Current State
        +
Action
        ↓
Reducer
        ↓
New State
```

Example:

```text
Employees
    +
ADD_EMPLOYEE
    ↓
Reducer
    ↓
Updated Employees List
```

---

## Reducer Structure

```jsx
function reducer(
  state,
  action
) {
  switch (
    action.type
  ) {

    case "ACTION":

      return newState;

    default:
      return state;
  }
}
```

---

## Common Action Types

Example:

```text
ADD_EMPLOYEE

DELETE_EMPLOYEE

UPDATE_EMPLOYEE

SET_EMPLOYEES
```

---

## useState vs useReducer

| useState | useReducer |
|-----------|------------|
| Simple State | Complex State |
| Few Updates | Many Updates |
| Easier Syntax | More Structured |
| Small Components | Business Logic |

---

## Employee Directory Example

Before:

```jsx
setEmployees(
  [...employees, employee]
);
```

Update logic existed throughout the application.

---

After:

```jsx
dispatch({
  type: "ADD_EMPLOYEE",
  payload: employee,
});
```

Reducer handles all state updates.

---

## Day 6 Implementation

Reducer File:

```text
reducers/
└── employeeReducer.js
```

Actions:

```text
SET_EMPLOYEES

ADD_EMPLOYEE

DELETE_EMPLOYEE

UPDATE_EMPLOYEE
```

State Management:

```text
EmployeeContext
        ↓
useReducer
        ↓
dispatch()
        ↓
employeeReducer
```

---

## Advantages

- Centralized State Logic
- Cleaner Components
- Easier Maintenance
- Predictable Updates
- Better Scalability

---

## Best Practices

- Use constants for action types in larger projects.
- Keep reducers pure.
- Avoid API calls inside reducers.
- Keep reducer logic predictable.
- Use useReducer for complex state updates.

---

## Summary

- useReducer manages complex state.
- State updates happen through actions.
- Actions are sent using dispatch().
- Reducers return new state.
- useReducer is ideal for CRUD-based applications.