# Code Refactoring And Best Practices

## What is Refactoring?

Refactoring is the process of improving the internal structure of code without changing its external behavior.

Goal:

```text
Better Code

Same Functionality
```

Users should not notice any functional difference after refactoring.

---

## Why Refactor Code?

As applications grow:

```text
More Components

More State

More Logic

More Repetition
```

Code becomes harder to maintain.

Refactoring helps improve:

```text
Readability

Maintainability

Scalability

Reusability
```

---

## Benefits of Refactoring

### Cleaner Code

Before:

```jsx
Large Components

Repeated Logic

Difficult Navigation
```

After:

```jsx
Small Components

Reusable Logic

Easy Maintenance
```

---

### Better Scalability

Well-structured applications are easier to extend.

Example:

```text
New Features

New Pages

New Components
```

can be added more safely.

---

### Reduced Bugs

Cleaner code reduces implementation mistakes and duplication.

---

## DRY Principle

DRY stands for:

```text
Don't Repeat Yourself
```

Avoid duplicating:

```text
Logic

Functions

Components

Styles
```

---

### Bad Example

```jsx
<button>
  Save
</button>

<button>
  Update
</button>

<button>
  Delete
</button>
```

Repeated implementation.

---

### Better Example

```jsx
<Button>
  Save
</Button>

<Button>
  Update
</Button>

<Button>
  Delete
</Button>
```

Single reusable component.

---

## Single Responsibility Principle (SRP)

Every component should have one responsibility.

---

### Bad Example

```text
EmployeeForm

Fetch Data

Validate Fields

Manage Theme

Handle Search
```

Too many responsibilities.

---

### Better Example

```text
EmployeeForm
      ↓
Form Logic

useFetch
      ↓
API Logic

ThemeContext
      ↓
Theme Logic
```

Each piece has one responsibility.

---

## Separation of Concerns

Different application responsibilities should be separated.

Example:

```text
UI

Business Logic

State Management

API Communication
```

should not be mixed together.

---

## Good Project Structure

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

---

## Components Folder

Contains reusable UI elements.

Example:

```text
Button

Input

Navbar

EmployeeCard
```

---

## Pages Folder

Contains screen-level components.

Example:

```text
Home

Employees

EmployeeDetails
```

---

## Services Folder

Contains API communication logic.

Example:

```text
getEmployees()

createEmployee()

deleteEmployee()

updateEmployee()
```

---

## Hooks Folder

Contains custom hooks.

Example:

```text
useFetch()

useLocalStorage()
```

---

## Context Folder

Contains shared application state.

Example:

```text
EmployeeContext

ThemeContext
```

---

## Reducers Folder

Contains reducer functions.

Example:

```text
employeeReducer
```

---

## Component Reusability

Reusable components improve maintainability.

Implemented:

```text
Button Component

Input Component
```

Used in:

```text
Navbar

EmployeeForm

SearchBar
```

---

## State Management Refactoring

Before:

```text
App.jsx

employees

CRUD functions

Theme logic

Fetch logic
```

Large component.

---

After:

```text
EmployeeContext

ThemeContext

Custom Hooks

Reducers
```

Responsibilities separated.

---

## Local Storage Refactoring

Before:

```text
Temporary Data
```

Lost after refresh.

---

After:

```text
Persistent State

Stored In Local Storage
```

Improved user experience.

---

## Best Practices

### Naming

Use meaningful names.

Good:

```jsx
filteredEmployees

selectedDepartment

handleSubmit
```

Avoid:

```jsx
data

temp

x
```

---

### Small Components

Keep components focused.

Example:

```text
Navbar

EmployeeCard

SearchBar

EmployeeForm
```

instead of one huge file.

---

### Reusability

If code is repeated:

```text
Button

Input

Helper Functions
```

consider extracting it.

---

### Context Usage

Use Context only for:

```text
Shared State
```

Examples:

```text
Employees

Theme

Authentication
```

Do not move all local state into Context.

---

### Performance

Use:

```text
React.memo

useMemo

useCallback
```

only when useful.

Avoid premature optimization.

---

## Employee Directory Refactoring Summary

Implemented:

```text
Context API

useReducer

Custom Hooks

Reusable Components

Local Storage

Search

Filter

Sorting

Theme Management
```

Result:

```text
Cleaner

Scalable

Maintainable

Reusable Application
```

---

## Summary

- Refactoring improves code quality without changing behavior.
- Follow the DRY Principle.
- Follow the Single Responsibility Principle.
- Separate UI, state, and API logic.
- Use reusable components.
- Maintain a clean project structure.
- Write code that is easy to read, maintain, and extend.