# Loading And Error States

## Why Do We Need Loading States?

API requests are asynchronous.

The application does not receive data immediately.

Example:

```text
React Application
        ↓
API Request
        ↓
Waiting...
        ↓
Response Received
        ↓
Display Data
```

Without a loading state, users may see:

```text
Blank Screen
```

which creates a poor user experience.

---

## What is a Loading State?

A Loading State tells users that data is currently being fetched.

Example:

```text
Loading Employees...
```

Common UI Elements:

- Spinner
- Loading Text
- Skeleton Screens
- Progress Indicators

---

## React Loading State

Example:

```jsx
const [loading, setLoading] =
  useState(true);
```

Before API Call:

```js
setLoading(true);
```

After API Call:

```js
setLoading(false);
```

---

## Loading State Flow

```text
Page Loads
      ↓
Loading = true
      ↓
API Request
      ↓
Response Received
      ↓
Loading = false
      ↓
Display Data
```

---

## Conditional Rendering

Example:

```jsx
if (loading) {
  return <h2>Loading...</h2>;
}
```

React displays:

```text
Loading...
```

until data becomes available.

---

## Why Do We Need Error States?

APIs can fail for many reasons.

Examples:

- No Internet Connection
- API Server Down
- Invalid Endpoint
- Permission Issues
- Timeout

Without error handling:

```text
Application Crash
```

or

```text
Blank Screen
```

---

## Error State

Example:

```jsx
const [error, setError] =
  useState("");
```

When an error occurs:

```js
setError(
  "Failed to load employees"
);
```

---

## Error Handling With try/catch

Example:

```js
try {
  const response =
    await axios.get(url);
} catch (error) {
  setError(
    "Failed to load data"
  );
}
```

---

## Conditional Error Rendering

Example:

```jsx
if (error) {
  return <h2>{error}</h2>;
}
```

Output:

```text
Failed to load employees
```

---

## Empty State

Sometimes APIs return an empty array.

Example:

```json
[]
```

In such cases:

```text
No Employees Found
```

should be displayed.

Example:

```jsx
{employees.length === 0 && (
  <NoData />
)}
```

---

## Common UI States

```text
Loading
    ↓
Success
```

Or

```text
Loading
    ↓
Error
```

Or

```text
Loading
    ↓
No Data
```

A well-designed application handles all three scenarios.

---

## Day 5 Example

Employee Directory Application:

```text
App Loads
      ↓
Loading...
      ↓
Axios GET Request
      ↓
Success Response
      ↓
Employee List
```

If API fails:

```text
Loading...
      ↓
Failed to load employees
```

If API returns empty data:

```text
No Employees Found
```

---

## Best Practices

- Always show a loading indicator.
- Handle API failures gracefully.
- Avoid blank screens.
- Provide meaningful error messages.
- Handle empty states separately.

---

## Summary

- Loading states improve user experience.
- Error states prevent application crashes.
- Empty states improve usability.
- Conditional rendering is commonly used for loading and error handling.
- Applications should handle Success, Error, and Empty scenarios.