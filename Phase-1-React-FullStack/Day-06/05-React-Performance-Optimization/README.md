# React Performance Optimization

## What is Performance Optimization?

Performance optimization is the process of improving the efficiency of a React application by reducing unnecessary computations and re-renders.

The goal is to improve:

```text
Rendering Performance

Application Responsiveness

User Experience
```

---

## What Causes Re-renders?

A React component re-renders when:

- State Changes
- Props Change
- Context Changes
- Parent Component Re-renders

Example:

```jsx
const [count, setCount] =
  useState(0);
```

When:

```jsx
setCount(count + 1);
```

React re-renders the component.

---

## Re-render Flow

```text
State Change
      ↓
Component Re-render
      ↓
Child Component Re-render
```

Sometimes child components re-render even when their data has not changed.

This can impact performance in large applications.

---

## React.memo

### What is React.memo?

React.memo is a Higher Order Component (HOC) that prevents unnecessary re-renders.

Example:

```jsx
export default React.memo(
  EmployeeCard
);
```

React compares previous and current props.

If props have not changed:

```text
Skip Re-render
```

---

## React.memo Example

Without React.memo:

```text
Parent Re-render
        ↓
All Employee Cards Re-render
```

---

With React.memo:

```text
Parent Re-render
        ↓
Only Changed Cards Re-render
```

---

## useMemo

### What is useMemo?

useMemo memoizes calculated values.

It prevents expensive calculations from running on every render.

Syntax:

```jsx
const value =
  useMemo(
    () => calculation(),
    [dependencies]
  );
```

---

## Why useMemo?

Without useMemo:

```jsx
employees.filter(...)
```

runs on every render.

Even when data has not changed.

---

With useMemo:

```jsx
const filteredEmployees =
  useMemo(() => {
    return employees.filter(
      ...
    );
  }, [
    employees,
    searchTerm,
  ]);
```

Calculation only runs when dependencies change.

---

## useMemo Example

```jsx
const filteredEmployees =
  useMemo(() => {
    return employees.filter(
      (employee) =>
        employee.name
          .includes(searchTerm)
    );
  }, [
    employees,
    searchTerm,
  ]);
```

---

## useCallback

### What is useCallback?

useCallback memoizes functions.

It prevents React from creating new function references during every render.

Syntax:

```jsx
const callback =
  useCallback(
    () => {},
    []
  );
```

---

## Why useCallback?

Without useCallback:

```jsx
const deleteEmployee =
  () => {};
```

A new function is created on every render.

---

With useCallback:

```jsx
const deleteEmployee =
  useCallback(
    () => {},
    []
  );
```

Function reference remains stable.

---

## React.memo + useCallback

These hooks are often used together.

Without:

```text
Parent Re-render
        ↓
New Function Created
        ↓
Props Changed
        ↓
Child Re-renders
```

---

With:

```text
Parent Re-render
        ↓
Same Function Reference
        ↓
Props Unchanged
        ↓
Child Skips Re-render
```

---

## Day 6 Employee Directory Example

### React.memo

Applied To:

```text
EmployeeCard.jsx
```

Purpose:

```text
Prevent unnecessary card re-renders.
```

---

### useMemo

Applied To:

```text
Employee Search Filtering
```

Purpose:

```text
Avoid repeated filtering calculations.
```

---

### useCallback

Applied To:

```text
addEmployee()

deleteEmployee()

editEmployee()

updateEmployee()
```

Purpose:

```text
Prevent unnecessary function recreation.
```

---

## When To Optimize

Use optimization only when:

- Expensive Computations Exist
- Large Lists Exist
- Rendering Becomes Slow
- Performance Issues Are Measurable

Avoid premature optimization.

---

## Best Practices

- Use React.memo for reusable components.
- Use useMemo for expensive calculations.
- Use useCallback for functions passed as props.
- Measure before optimizing.
- Keep optimization simple and maintainable.

---

## Summary

- React re-renders when state or props change.
- React.memo prevents unnecessary component re-renders.
- useMemo memoizes computed values.
- useCallback memoizes functions.
- These tools improve performance in larger applications.