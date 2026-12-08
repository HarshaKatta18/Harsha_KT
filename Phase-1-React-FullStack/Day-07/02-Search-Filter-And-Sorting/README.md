# Search, Filter And Sorting

## Introduction

Modern applications often manage large amounts of data.

Examples:

```text
Employee Records

Products

Orders

Students

Customers
```

Users need ways to quickly find and organize information.

The most common techniques are:

```text
Search

Filter

Sort
```

---

## What is Search?

Search is the process of finding records that match user input.

Example:

```text
Search: har
```

Results:

```text
Harsha
Harish
Hari
```

Search attempts to find matching records.

---

## Search Using includes()

React applications commonly use:

```jsx
includes()
```

Example:

```jsx
employees.filter(
  (employee) =>
    employee.name
      .toLowerCase()
      .includes(
        searchTerm.toLowerCase()
      )
);
```

---

## Search Flow

```text
User Types
      ↓
Search Term Updated
      ↓
List Filtered
      ↓
Matching Records Displayed
```

---

## What is Filtering?

Filtering limits records based on specific conditions.

Example:

```text
Department

Role

Status

Category
```

Example:

```text
Department: Development
```

Result:

```text
Only Development Employees
```

---

## Filtering Using filter()

Example:

```jsx
employees.filter(
  (employee) =>
    employee.department ===
    "Development"
);
```

Result:

```text
Development Team Only
```

---

## Search vs Filter

### Search

```text
Find Matching Data
```

Example:

```text
Search Har
```

Result:

```text
Harsha
Hari
```

---

### Filter

```text
Select Specific Category
```

Example:

```text
Department = Testing
```

Result:

```text
Testing Team Only
```

---

## What is Sorting?

Sorting organizes data in a specific order.

Examples:

```text
A-Z

Z-A

Ascending

Descending
```

Commonly used for:

```text
Names

Salary

Price

Date
```

---

## Sorting Using sort()

Example:

```jsx
employees.sort(
  (a, b) =>
    a.name.localeCompare(
      b.name
    )
);
```

---

## Ascending Sort

```text
A-Z
```

Output:

```text
Ayesha
Harsha
Sourav
```

---

## Descending Sort

```text
Z-A
```

Output:

```text
Sourav
Harsha
Ayesha
```

---

## Combining Search, Filter and Sort

Most applications use all three together.

Flow:

```text
Employees
    ↓
Search
    ↓
Filter
    ↓
Sort
    ↓
Display
```

---

## Example

Search:

```text
har
```

Filter:

```text
Development
```

Sort:

```text
A-Z
```

Result:

```text
Development Employees
Containing "har"
Sorted Alphabetically
```

---

## Employee Directory Implementation

Features Added:

```text
Search By Name

Department Filter

Name Sorting A-Z

Name Sorting Z-A
```

Implemented using:

```jsx
useMemo()
```

to avoid unnecessary calculations.

---

## Why useMemo?

Without useMemo:

```text
Filtering Runs
On Every Render
```

---

With useMemo:

```text
Filtering Runs
Only When Dependencies Change
```

Example:

```jsx
const filteredEmployees =
  useMemo(() => {

  }, [
    employees,
    searchTerm,
    selectedDepartment,
    sortOrder,
  ]);
```

---

## Search Best Practices

- Ignore case sensitivity.
- Provide instant feedback.
- Handle empty results gracefully.
- Keep search fast and responsive.

---

## Filter Best Practices

- Offer meaningful categories.
- Include an "All" option.
- Keep filter selections clear.

---

## Sorting Best Practices

- Provide both ascending and descending options.
- Use intuitive labels.
- Apply sorting after filtering.

---

## No Data Handling

When no records match:

```text
No Employees Found
```

should be displayed instead of an empty list.

---

## Summary

- Search finds matching records.
- Filtering narrows results using conditions.
- Sorting organizes displayed records.
- Most applications combine all three.
- useMemo improves performance for filtering and sorting operations.