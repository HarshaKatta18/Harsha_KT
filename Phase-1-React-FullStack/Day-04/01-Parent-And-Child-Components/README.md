# Parent and Child Components

## What are Parent and Child Components?

React applications are built using components.

A component can render another component.

The component rendering another component is called the Parent Component.

The rendered component is called the Child Component.

Example:

```jsx
function App() {
  return <Header />;
}
```

Here:

- App is the Parent Component.
- Header is the Child Component.

---

## Passing Data Using Props

Props (Properties) allow data to be passed from a Parent Component to a Child Component.

Example:

```jsx
<EmployeeCard
  name="Harsha"
  role="Software Engineer"
/>
```

Child Component:

```jsx
function EmployeeCard(props) {
  return (
    <h2>{props.name}</h2>
  );
}
```

---

## Reusable Components

Components should be reusable.

Instead of creating separate components for every employee:

```jsx
<EmployeeCard name="Harsha" />
<EmployeeCard name="Ayesha" />
<EmployeeCard name="Anand" />
```

we create one reusable EmployeeCard component.

Benefits:

- Less code
- Easier maintenance
- Better scalability

---

## Component Composition

Component Composition means combining smaller components to build larger applications.

Example:

```text
App
│
├── Header
├── SearchBar
├── EmployeeList
└── EmployeeCard
```

Each component handles a specific responsibility.

---

## Day 4 Example

In Employee Directory Application:

```text
Employees
│
└── EmployeeList
     │
     └── EmployeeCard
```

Employee details are passed as Props from Parent to Child.

---

## Advantages

- Better code organization
- Reusability
- Easier testing
- Cleaner UI structure

---

## Summary

- Parent Components render Child Components.
- Props pass data from Parent to Child.
- Components should be reusable.
- Component Composition helps build scalable applications.