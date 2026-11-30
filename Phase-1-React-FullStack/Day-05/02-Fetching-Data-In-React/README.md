# Fetching Data In React

## What is Data Fetching?

Data Fetching is the process of retrieving data from an external API and displaying it in a React application.

Example:

```text
React Application
        ↓
Fetch API / Axios
        ↓
REST API
        ↓
JSON Response
        ↓
React State
        ↓
UI
```

---

## Why Fetch Data?

Modern applications rarely use hardcoded data.

Examples:

- Employee Management Systems
- E-Commerce Websites
- Banking Applications
- Social Media Platforms

All retrieve data from APIs.

---

## Fetch API

Fetch API is a built-in browser API used for making HTTP requests.

Example:

```js
fetch(url);
```

It returns a Promise.

---

## Basic Fetch Request

```js
const response =
  await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

const data =
  await response.json();
```

---

## Understanding Response.json()

APIs usually return JSON.

Example Response:

```json
[
  {
    "id": 1,
    "name": "Leanne Graham"
  }
]
```

Convert JSON Response:

```js
const data =
  await response.json();
```

Now:

```js
data
```

contains a JavaScript object/array.

---

## Async API Calls

API requests take time.

Example:

```text
React
   ↓
Request
   ↓
Server
   ↓
Response
```

To handle asynchronous operations:

```js
async
await
```

are commonly used.

Example:

```js
async function fetchData() {

}
```

---

## Using useEffect For API Calls

We typically fetch data when the component loads.

Example:

```jsx
useEffect(() => {
  fetchEmployees();
}, []);
```

The empty dependency array means:

```text
Run once after component mounts.
```

---

## API Response Flow

```text
Component Loads
       ↓
useEffect
       ↓
fetch()
       ↓
Response
       ↓
setState()
       ↓
Re-render UI
```

---

## Handling Errors

API requests can fail.

Possible reasons:

- Internet unavailable
- Invalid URL
- Server Down
- Authorization Failure

Use:

```js
try {
} catch {
}
```

Example:

```js
try {
  const response =
    await fetch(url);
} catch (error) {
  console.error(error);
}
```

---

## Checking Response Status

Example:

```js
if (!response.ok) {
  throw new Error(
    "Failed to fetch data"
  );
}
```

Useful for handling:

```text
404
500
401
```

errors.

---

## Day 5 Example

Employee Directory Application:

Before:

```text
employees.js
       ↓
Static Data
```

After:

```text
REST API
      ↓
React State
      ↓
Employee Cards
```

Data now comes from an external API.

---

## Advantages

- Real-time Data
- Dynamic Applications
- Integration With Backend Systems
- Scalable Architecture

---

## Summary

- Fetch API retrieves data from servers.
- fetch() returns a Promise.
- async/await simplifies asynchronous code.
- useEffect is commonly used to fetch data when components load.
- response.json() converts JSON into JavaScript objects.
- try/catch handles errors gracefully.