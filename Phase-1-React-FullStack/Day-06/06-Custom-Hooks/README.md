# Custom Hooks

## What are Custom Hooks?

Custom Hooks are JavaScript functions that allow developers to reuse stateful React logic across multiple components.

A Custom Hook is a regular function that uses one or more React Hooks internally.

Naming Convention:

```jsx
useSomething()
```

Every Custom Hook must start with:

```text
use
```

---

## Why Custom Hooks?

Sometimes the same logic is repeated across multiple components.

Example:

```text
API Fetching Logic

Loading State

Error Handling

Local Storage Logic

Form Logic
```

Repeating the same code violates the DRY principle:

```text
Don't Repeat Yourself
```

Custom Hooks help eliminate duplication.

---

## Custom Hook Structure

Example:

```jsx
function useSomething() {

}
```

Inside the hook:

```jsx
useState()

useEffect()

useContext()

useReducer()
```

can be used normally.

---

## How Custom Hooks Work

Custom Hooks:

```text
Encapsulate Logic
```

and return:

```text
State

Functions

Values
```

which can be reused across components.

---

## Example

Without Custom Hook:

```jsx
const [loading, setLoading] =
  useState(true);

const [error, setError] =
  useState("");

useEffect(() => {

}, []);
```

Repeated everywhere.

---

With Custom Hook:

```jsx
const {
  data,
  loading,
  error,
} = useFetch();
```

Clean and reusable.

---

## useFetch Hook

### Purpose

Reusable API Fetching Logic.

Handles:

```text
Data

Loading

Error Handling
```

---

## Example Usage

```jsx
const {
  data,
  loading,
  error,
} = useFetch();
```

Returned Values:

```text
data

loading

error
```

---

## useFetch Flow

```text
Component
      ↓
useFetch()
      ↓
API Request
      ↓
Response
      ↓
Hook State Updated
      ↓
UI Updated
```

---

## useLocalStorage Hook

### Purpose

Persist data inside browser storage.

Data remains available even after:

```text
Page Refresh

Browser Restart
```

---

## Example Usage

```jsx
const [
  theme,
  setTheme,
] = useLocalStorage(
  "theme",
  "light"
);
```

---

## useLocalStorage Flow

```text
localStorage
        ↓
Custom Hook
        ↓
Component
```

Example:

```text
Theme Preference

Language Preference

User Settings

Dashboard Layout
```

---

## Day 6 Theme Example

Theme Context used:

```jsx
const [
  theme,
  setTheme,
] = useLocalStorage(
  "theme",
  "light"
);
```

Benefits:

```text
Theme Persistence

Shared State

User Preferences
```

Refreshing the application does not reset the selected theme.

---

## Advantages of Custom Hooks

- Reusable Logic
- Cleaner Components
- Better Maintainability
- Easier Testing
- Reduced Duplication

---

## When To Create Custom Hooks

Create a Custom Hook when:

```text
Logic is Repeated

State Logic is Shared

Code Becomes Difficult To Maintain
```

Examples:

```text
useFetch

useLocalStorage

useTheme

useAuth

usePagination
```

---

## Best Practices

- Always start hook names with "use".
- Keep hooks focused on a single responsibility.
- Avoid putting UI inside hooks.
- Return only the required data and functions.
- Reuse hooks whenever possible.

---

## Day 6 Implementation

Created:

```text
hooks/
│
├── useFetch.js
│
└── useLocalStorage.js
```

Used For:

```text
Employee Data Fetching

Theme Persistence
```

---

## Summary

- Custom Hooks allow logic reuse.
- Hook names must start with "use".
- Hooks can contain React Hooks internally.
- useFetch simplifies API communication.
- useLocalStorage simplifies persistence.
- Custom Hooks improve code quality and maintainability.