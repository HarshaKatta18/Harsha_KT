# Local Storage

## What is Local Storage?

Local Storage is a browser feature that allows applications to store data directly inside the user's browser.

Data stored in Local Storage remains available even after:

```text
Page Refresh

Browser Restart

System Restart
```

making it useful for persisting application data.

---

## Why Use Local Storage?

React state is temporary.

Example:

```text
Add Employee
      ↓
Refresh Page
      ↓
Employee Lost
```

React state gets reset when the application reloads.

Local Storage solves this problem.

Example:

```text
Add Employee
      ↓
Store In Local Storage
      ↓
Refresh Page
      ↓
Employee Still Available
```

---

## Local Storage Characteristics

- Stores data as strings.
- Persists after browser refresh.
- Available only in the user's browser.
- Supports key-value storage.

Example:

```text
Key

employees
```

```text
Value

[ ...employee data ]
```

---

## Local Storage Methods

### setItem()

Used to store data.

Syntax:

```jsx
localStorage.setItem(
  key,
  value
);
```

Example:

```jsx
localStorage.setItem(
  "theme",
  "dark"
);
```

---

### getItem()

Used to retrieve data.

Syntax:

```jsx
localStorage.getItem(
  key
);
```

Example:

```jsx
const theme =
  localStorage.getItem(
    "theme"
  );
```

---

### removeItem()

Used to remove specific data.

Syntax:

```jsx
localStorage.removeItem(
  key
);
```

Example:

```jsx
localStorage.removeItem(
  "employees"
);
```

---

### clear()

Removes all Local Storage data.

Syntax:

```jsx
localStorage.clear();
```

---

## Object Storage Problem

Local Storage stores only strings.

This does NOT work correctly:

```jsx
localStorage.setItem(
  "employee",
  employee
);
```

Result:

```text
[object Object]
```

---

## JSON.stringify()

Converts JavaScript objects into strings.

Example:

```jsx
JSON.stringify(
  employees
);
```

Output:

```text
"[{...}]"
```

Safe for Local Storage.

---

## JSON.parse()

Converts stored strings back into JavaScript objects.

Example:

```jsx
JSON.parse(
  localStorage.getItem(
    "employees"
  )
);
```

Output:

```text
Array Of Employee Objects
```

---

## Persisting React State

A common pattern:

```jsx
useEffect(() => {
  localStorage.setItem(
    "employees",
    JSON.stringify(
      employees
    )
  );
}, [employees]);
```

Flow:

```text
Employee Added
       ↓
State Updated
       ↓
Local Storage Updated
```

---

## Loading Saved Data

Example:

```jsx
const storedEmployees =
  JSON.parse(
    localStorage.getItem(
      "employees"
    )
  );
```

Used as:

```jsx
Initial State
```

or

```jsx
Application Bootstrap
```

Data source.

---

## Employee Directory Example

Implemented:

```text
Employee Persistence

Employee Retrieval

Delete Persistence

Update Persistence

Refresh Persistence
```

Example:

```text
Add Harsha
      ↓
Refresh Page
      ↓
Harsha Still Exists
```

---

## Reset Data Feature

Added:

```text
Reset Data Button
```

Purpose:

```text
Restore Original Dataset
```

Implementation:

```jsx
localStorage.removeItem(
  "employees"
);

window.location.reload();
```

Flow:

```text
Reset Data
      ↓
Delete Saved Data
      ↓
Refresh
      ↓
Fetch Original Employees
```

---

## Practical Use Cases

Local Storage is commonly used for:

```text
Theme Preferences

Shopping Cart

User Settings

Draft Forms

Cached Data

Recently Viewed Items
```

---

## Limitations

Local Storage:

```text
Browser Specific

Not Encrypted

Limited Storage Capacity
```

Do NOT store:

```text
Passwords

Sensitive Information

Authentication Secrets
```

---

## Local Storage vs React State

| React State | Local Storage |
|-------------|---------------|
| Temporary | Persistent |
| Lost On Refresh | Survives Refresh |
| Faster Access | Browser Storage |
| Component Scope | Browser Scope |

---

## Best Practices

- Use JSON.stringify() before storing objects.
- Use JSON.parse() when retrieving objects.
- Keep stored data minimal.
- Do not store sensitive information.
- Provide a way to reset data if needed.

---

## Summary

- Local Storage provides persistent browser storage.
- Data survives refresh and browser restarts.
- Use setItem() to save data.
- Use getItem() to retrieve data.
- Use removeItem() to delete stored data.
- JSON.stringify() and JSON.parse() are required for objects.
- Local Storage improves user experience by preserving application data.