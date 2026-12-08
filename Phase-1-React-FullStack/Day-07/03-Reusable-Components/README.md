# Reusable Components

## What are Reusable Components?

Reusable Components are React components that can be used multiple times across an application with different data and behavior.

Instead of rewriting the same UI repeatedly, developers create a component once and reuse it wherever needed.

Example:

```jsx
<Button>
  Save
</Button>

<Button>
  Delete
</Button>

<Button>
  Update
</Button>
```

The same Button component can be reused with different content.

---

## Why Use Reusable Components?

Without reusable components:

```jsx
<button>Save</button>

<button>Delete</button>

<button>Update</button>
```

The same HTML structure is repeated throughout the project.

This increases:

```text
Code Duplication

Maintenance Effort

Inconsistency
```

---

## Benefits of Reusable Components

### Code Reusability

Write once and use many times.

```text
One Button Component
```

Used Across:

```text
Navbar

Forms

Dialogs

Tables
```

---

### Consistency

Every instance follows the same design and behavior.

Example:

```text
Same Colors

Same Hover Effects

Same Styling
```

---

### Easier Maintenance

Instead of updating multiple files:

```text
Update Component Once
```

All usages automatically receive the change.

---

### Better Scalability

Large applications often contain hundreds of components.

Reusable components make applications easier to scale.

---

## Component Reusability Principle

Goal:

```text
Reusable

Configurable

Maintainable
```

Components should accept data through props and remain flexible.

Example:

```jsx
<Button>
  Submit
</Button>
```

```jsx
<Button>
  Delete
</Button>
```

Same component.

Different use case.

---

## Common Reusable Components

Examples:

```text
Button

Input

Modal

Card

Table

Dropdown

Loader
```

Many UI libraries are collections of reusable components.

Examples:

```text
Material UI

Ant Design

Chakra UI

Fluent UI
```

---

## Reusable Button Component

Example:

```jsx
function Button({
  children,
  ...props
}) {
  return (
    <button {...props}>
      {children}
    </button>
  );
}
```

Usage:

```jsx
<Button>
  Add Employee
</Button>
```

---

## Reusable Input Component

Example:

```jsx
function Input({
  type,
  value,
  onChange,
  placeholder,
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
}
```

Usage:

```jsx
<Input
  type="text"
  value={name}
  onChange={handleChange}
/>
```

---

## Props and Reusability

Props make components configurable.

Example:

```jsx
<Button
  className="danger"
>
  Delete
</Button>
```

Same component.

Different styling.

---

## Employee Directory Example

Reusable Components Created:

```text
Button Component

Input Component
```

Used In:

```text
EmployeeForm

Navbar

SearchBar
```

---

## Before Refactoring

```jsx
<button />

<button />

<button />
```

Multiple duplicate elements.

---

## After Refactoring

```jsx
<Button />

<Button />

<Button />
```

Single reusable source.

---

## DRY Principle

DRY stands for:

```text
Don't Repeat Yourself
```

Reusable components help enforce the DRY principle.

---

## Best Practices

- Make components reusable.
- Keep components focused on one responsibility.
- Use props for customization.
- Avoid hardcoding values.
- Prefer composition over duplication.

---

## Summary

- Reusable Components reduce duplication.
- They improve consistency.
- They simplify maintenance.
- Props make components flexible.
- Reusability is a fundamental React development practice.