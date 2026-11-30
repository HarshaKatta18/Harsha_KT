# Axios

## What is Axios?

Axios is a popular JavaScript library used for making HTTP requests.

Axios simplifies API communication and provides features that are easier to use compared to the native Fetch API.

Installation:

```bash
npm install axios
```

---

## Why Axios?

Compared to Fetch API:

### Fetch

```js
const response =
  await fetch(url);

const data =
  await response.json();
```

---

### Axios

```js
const response =
  await axios.get(url);

const data =
  response.data;
```

Axios requires less code and automatically converts JSON responses.

---

## Advantages of Axios

- Simpler Syntax
- Automatic JSON Parsing
- Better Error Handling
- Request and Response Interceptors
- Request Cancellation
- Timeout Support

---

## Axios GET Request

Used to retrieve data.

Example:

```js
axios.get(
  "https://jsonplaceholder.typicode.com/users"
);
```

---

## Axios POST Request

Used to create new data.

Example:

```js
axios.post(
  "/employees",
  employee
);
```

Request Body:

```json
{
  "name": "Harsha"
}
```

---

## Axios PUT Request

Used to update existing data.

Example:

```js
axios.put(
  "/employees/1",
  employee
);
```

---

## Axios DELETE Request

Used to remove data.

Example:

```js
axios.delete(
  "/employees/1"
);
```

---

## Accessing Response Data

Axios stores API response data inside:

```js
response.data
```

Example:

```js
const response =
  await axios.get(url);

console.log(
  response.data
);
```

---

## Error Handling

Axios requests should be wrapped in:

```js
try {
}
catch {
}
```

Example:

```js
try {
  const response =
    await axios.get(url);
} catch (error) {
  console.error(error);
}
```

---

## Axios Request Lifecycle

```text
React Component
        ↓
Axios Request
        ↓
REST API
        ↓
JSON Response
        ↓
response.data
        ↓
React State
        ↓
UI Update
```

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
Axios
↓
JSONPlaceholder API
↓
Employee Data
↓
React State
↓
UI
```

Example:

```js
const response =
  await getEmployees();

setEmployees(
  response.data
);
```

---

## Axios vs Fetch

| Feature | Fetch | Axios |
|----------|--------|--------|
| Built Into Browser | ✅ | ❌ |
| Installation Required | ❌ | ✅ |
| Auto JSON Parsing | ❌ | ✅ |
| Error Handling | Basic | Better |
| Interceptors | ❌ | ✅ |
| Request Cancellation | Limited | ✅ |

---

## Summary

- Axios is an HTTP client library.
- Axios simplifies API communication.
- axios.get() retrieves data.
- axios.post() creates data.
- axios.put() updates data.
- axios.delete() removes data.
- Response data is available in response.data.
- try/catch helps handle errors gracefully.