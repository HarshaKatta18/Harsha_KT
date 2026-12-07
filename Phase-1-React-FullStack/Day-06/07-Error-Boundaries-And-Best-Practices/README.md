# Error Boundaries And Best Practices

## What are Error Boundaries?

Error Boundaries are React components that catch JavaScript errors occurring in their child component tree and display a fallback user interface instead of allowing the entire application to crash.

Without an Error Boundary:

```text
Component Error
      ↓
Application Crash
      ↓
White Screen
```

With an Error Boundary:

```text
Component Error
      ↓
Error Boundary
      ↓
Fallback UI
```

---

## Why Do We Need Error Boundaries?

Applications are not perfect.

Errors may occur because of:

```text
API Failures

Unexpected Data

Programming Errors

Third Party Libraries

Runtime Exceptions
```

Without proper error handling:

```text
Entire Application Crashes
```

---

## Before Error Boundaries

Example:

```jsx
function EmployeeCard() {

  throw new Error(
    "Something went wrong"
  );

  return <div />;
}
```

Result:

```text
White Screen
```

---

## After Error Boundaries

Example:

```text
Something went wrong.
Please refresh the application.
```

The application remains usable.

---

## Creating an Error Boundary

React Error Boundaries must be implemented using Class Components.

Example:

```jsx
class ErrorBoundary
extends React.Component {

}
```

---

## Lifecycle Methods

### getDerivedStateFromError()

Called after an error occurs.

Used to update state and display fallback UI.

Example:

```jsx
static getDerivedStateFromError() {
  return {
    hasError: true,
  };
}
```

---

### componentDidCatch()

Used for logging errors.

Example:

```jsx
componentDidCatch(
  error,
  errorInfo
) {
  console.error(error);
}
```

---

## Example Flow

```text
Child Component Error
          ↓
Error Boundary
          ↓
hasError = true
          ↓
Fallback Screen
```

---

## Day 6 Implementation

Created:

```text
components/
│
└── ErrorBoundary/
    └── ErrorBoundary.jsx
```

Wrapped Application:

```jsx
<ErrorBoundary>

  <ThemeProvider>

    <EmployeeProvider>

      <App />

    </EmployeeProvider>

  </ThemeProvider>

</ErrorBoundary>
```

---

## What Errors Can Error Boundaries Catch?

✅ Render Errors

✅ Lifecycle Errors

✅ Constructor Errors

---

## What Errors Cannot Be Caught?

❌ Event Handlers

Example:

```jsx
onClick={() => {
  throw new Error();
}}
```

❌ Async Code

```jsx
setTimeout()

Promise Rejections
```

❌ API Errors

Use:

```jsx
try/catch
```

for these scenarios.

---

## Fallback UI

A fallback UI should:

```text
Explain The Issue

Avoid Blank Screens

Provide Recovery Options
```

Example:

```text
Oops! Something went wrong.

Reload Application
```

---

## React Application Best Practices

### Folder Structure

```text
src
│
├── components
├── pages
├── services
├── hooks
├── context
├── reducers
├── assets
├── App.jsx
└── main.jsx
```

Keep responsibilities separated.

---

## Context Best Practices

Use Context for:

```text
Theme

Authentication

Current User

Employee Data
```

Avoid placing every state value into Context.

---

## State Management Best Practices

### useState

Use for:

```text
Simple State
```

Examples:

```text
Modal State

Input State

Dropdown State
```

---

### useReducer

Use for:

```text
Complex State
```

Examples:

```text
CRUD Operations

Shopping Cart

Authentication
```

---

## Performance Best Practices

Use:

```text
React.memo

useMemo

useCallback
```

only when required.

Avoid premature optimization.

Measure performance before optimizing.

---

## Custom Hooks Best Practices

Custom Hooks should:

```text
Have Single Responsibility

Be Reusable

Start With "use"
```

Examples:

```text
useFetch

useLocalStorage

useTheme
```

---

## Day 6 Final Architecture

```text
ThemeContext
        ↓
EmployeeContext
        ↓
useReducer
        ↓
Employee State
        ↓
Components

useFetch
        ↓
API Integration

useLocalStorage
        ↓
Theme Persistence

ErrorBoundary
        ↓
Application Protection
```

---

## Summary

- Error Boundaries prevent complete application crashes.
- They display fallback UI for rendering errors.
- Error Boundaries require Class Components.
- They improve application reliability and user experience.
- Good folder structure and state management practices improve maintainability and scalability.