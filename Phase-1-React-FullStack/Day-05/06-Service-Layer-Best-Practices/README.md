# Service Layer Best Practices

## What is a Service Layer?

A Service Layer is a dedicated layer responsible for handling API communication and business-related operations.

Instead of placing API calls directly inside React components, API logic is moved to separate service files.

---

## Why Do We Need a Service Layer?

Without a Service Layer:

```jsx
function Employees() {

  useEffect(() => {

    axios.get("/employees");

    axios.post("/employees");

    axios.put("/employees/1");

    axios.delete("/employees/1");

  }, []);
}
```

Problems:

- Large Components
- Difficult Maintenance
- Duplicate API Calls
- Poor Separation Of Concerns

---

## With a Service Layer

API Operations:

```text
employeeService.js
```

UI Operations:

```text
Employees.jsx
```

Business logic and presentation logic stay separated.

---

## Recommended Project Structure

```text
src
│
├── components
│
├── pages
│
├── services
│   └── employeeService.js
│
├── App.jsx
│
└── main.jsx
```

---

## Service Layer Responsibilities

A Service Layer should handle:

- API Calls
- URLs
- HTTP Methods
- Request Configuration
- Headers
- Authentication Tokens
- Business Operations

React Components should focus on:

- Displaying Data
- Handling User Input
- Rendering UI

---

## Example Service File

```js
import axios from "axios";

export const getEmployees = () => {
  return axios.get("/employees");
};
```

Component:

```js
import {
  getEmployees
} from "../services/employeeService";
```

---

## Separation Of Concerns

### UI Layer

```jsx
Employees.jsx
```

Responsibilities:

```text
Display Employees
Render Forms
Handle User Actions
```

---

### Service Layer

```js
employeeService.js
```

Responsibilities:

```text
GET Employee
POST Employee
PUT Employee
DELETE Employee
```

---

## Environment Variables

Hardcoded URLs should be avoided.

Bad Practice:

```js
const BASE_URL =
 "https://jsonplaceholder.typicode.com/users";
```

---

Better Practice:

```env
VITE_API_URL=https://jsonplaceholder.typicode.com/users
```

```js
const BASE_URL =
 import.meta.env.VITE_API_URL;
```

Benefits:

- Easier Maintenance
- Easy Deployment
- Environment Specific Configuration

---

## Environment Types

### Development

```env
VITE_API_URL=http://localhost:8080/employees
```

---

### Testing

```env
VITE_API_URL=https://test-api.company.com/employees
```

---

### Production

```env
VITE_API_URL=https://api.company.com/employees
```

The code remains unchanged.

Only configuration changes.

---

## Day 5 Example

Employee Directory Application:

```text
EmployeeForm
EmployeeList
EmployeeCard
      ↓
App.jsx
      ↓
employeeService.js
      ↓
Axios
      ↓
REST API
```

CRUD Operations:

```text
getEmployees()

createEmployee()

updateEmployeeApi()

deleteEmployeeApi()
```

are centralized inside:

```text
employeeService.js
```

---

## Benefits

- Cleaner Components
- Reusable API Logic
- Easier Testing
- Better Scalability
- Industry Standard Architecture
- Easier Environment Management

---

## Best Practices

- Keep API calls inside services.
- Avoid hardcoded URLs.
- Use environment variables.
- Reuse service methods across components.
- Keep UI and API logic separate.

---

## Summary

- Service Layer separates API communication from UI.
- Components should focus on rendering.
- Services should focus on data operations.
- Environment variables provide flexible configuration.
- Service Layer architecture improves maintainability, readability, and scalability.