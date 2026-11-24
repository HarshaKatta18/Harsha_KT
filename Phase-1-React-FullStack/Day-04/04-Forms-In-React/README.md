# Forms in React

## What are Forms?

Forms allow users to enter and submit data in a React application.

Examples:

- Login Form
- Registration Form
- Employee Form
- Contact Form

React forms are typically implemented using Controlled Components.

---

## Controlled Components

A Controlled Component is an input element whose value is controlled by React state.

Example:

```jsx
const [name, setName] = useState("");
```

```jsx
<input
  value={name}
  onChange={(event) =>
    setName(event.target.value)
  }
/>
```

The displayed value always comes from React state.

---

## Handling Form Inputs

React captures user input using the onChange event.

Example:

```jsx
onChange={(event) =>
  setName(event.target.value)
}
```

Flow:

```text
User Types
      ↓
onChange
      ↓
State Updates
      ↓
Component Re-renders
      ↓
UI Updates
```

---

## Multiple Form Fields

A form can manage multiple pieces of state.

Example:

```jsx
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [department, setDepartment] =
  useState("");
```

Each field has its own state.

---

## Form Submission

React forms are submitted using:

```jsx
onSubmit
```

Example:

```jsx
<form onSubmit={handleSubmit}>
```

Prevent default browser behavior:

```jsx
event.preventDefault();
```

This prevents page refresh.

---

## Basic Input Validation

Validation checks whether user input is valid before processing.

Example:

```jsx
if (!name.trim()) {
  return;
}
```

Validation can check:

- Empty Fields
- Email Format
- Password Length
- Required Fields

---

## Day 4 Example

Employee Registration Form:

```text
Name
Email
Role
Department
```

Validation:

```text
All Fields Required
```

After successful validation:

```text
Employee Added
```

---

## Advantages of Controlled Components

- Better Control
- Easier Validation
- Predictable Behavior
- React Driven UI

---

## Summary

- React forms use state for input management.
- Controlled Components keep data inside React state.
- onChange updates state.
- onSubmit handles form submission.
- Validation ensures data correctness before processing.