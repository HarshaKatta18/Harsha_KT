# Event Handling Between Components

## What is Event Handling?

Event Handling allows React components to respond to user actions such as:

- Button Clicks
- Form Submission
- Input Changes
- Mouse Events

Example:

```jsx
<button onClick={handleClick}>
  Click Me
</button>
```

---

## Passing Functions as Props

Just like data can be passed using Props, functions can also be passed from Parent Components to Child Components.

Parent:

```jsx
<EmployeeCard
  deleteEmployee={deleteEmployee}
/>
```

Child:

```jsx
<button
  onClick={() =>
    deleteEmployee(id)
  }
>
  Delete
</button>
```

---

## Child-to-Parent Communication

Normally:

```text
Parent
   ↓
 Child
```

data flows using Props.

When a Child needs to notify a Parent, we pass a function from Parent to Child.

Flow:

```text
Child Event
     ↓
Parent Function
     ↓
Parent State Update
```

This is called Child-to-Parent Communication.

---

## Day 4 Example

Employee Directory Application:

```text
EmployeeCard
      ↓
Delete Button Clicked
      ↓
deleteEmployee(id)
      ↓
Employees State Updated
      ↓
UI Re-renders
```

---

## Benefits

- Reusable Components
- Better Separation of Logic
- Cleaner State Management
- Controlled Data Flow

---

## Common Use Cases

- Delete Employee
- Add Product to Cart
- Remove Product from Cart
- Submit Actions
- Toggle States

---

## Summary

- Functions can be passed as Props.
- Child Components can trigger Parent actions.
- Child-to-Parent communication is achieved using callback functions.
- Commonly used for Add/Delete operations.