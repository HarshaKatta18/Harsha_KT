# Advanced Form Validation

## What is Form Validation?

Form Validation is the process of checking user input before it is submitted or processed.

Validation ensures that users provide correct, complete, and meaningful information.

Example:

```text
Name
Email
Role
Department
```

Before saving employee information, the form should verify that all fields contain valid data.

---

## Why is Validation Important?

Without validation:

```text
Invalid Data
Duplicate Records
Application Errors
Poor User Experience
```

may occur.

Examples:

```text
abc
123
@@@@@
```

These values are not valid employee names.

Validation improves:

- Data Accuracy
- User Experience
- Application Reliability
- Data Consistency

---

## Types of Validation

### Required Field Validation

Ensures that a field is not empty.

Example:

```jsx
if (!name.trim()) {
  errors.name =
    "Name is required";
}
```

---

### Length Validation

Ensures that a value meets minimum or maximum length requirements.

Example:

```jsx
if (name.length < 3) {
  errors.name =
    "Name must contain at least 3 characters";
}
```

Examples:

```text
H      ❌
Ha     ❌
Har    ✅
Harsha ✅
```

---

### Pattern Validation

Ensures that data follows a specific format.

Examples:

```text
Emails

Phone Numbers

Employee IDs
```

---

### Regular Expression Validation (Regex)

Regular Expressions help validate text patterns.

Example:

```jsx
/^[A-Za-z ]+$/
```

Allows:

```text
Harsha
John Smith
```

Rejects:

```text
1234
@@@@
Harsha123
```

---

## Email Validation

Email addresses should follow a valid structure.

Example:

```text
username@domain.com
```

Regex:

```jsx
/^[^\s@]+@[^\s@]+\.[^\s@]+$/
```

Valid:

```text
harsha@gmail.com
john.doe@company.com
```

Invalid:

```text
abc
gmail.com
@test
```

---

## Validation Approaches

### Submission Validation

Validation occurs only after the user clicks Submit.

Flow:

```text
Enter Data
      ↓
Submit
      ↓
Validate
      ↓
Show Errors
```

---

### Real-Time Validation

Validation occurs while the user types.

Flow:

```text
Type
 ↓
Validate
 ↓
Instant Feedback
```

Used in:

```text
GitHub
LinkedIn
Microsoft
Amazon
```

---

## Error Handling

Validation errors should be displayed close to the relevant field.

Example:

```jsx
{errors.email && (
  <p className="error">
    {errors.email}
  </p>
)}
```

Example Output:

```text
Invalid Email Format
```

---

## Employee Directory Example

Implemented Validations:

```text
Name Required

Name Minimum Length

Name Character Validation

Email Required

Email Format Validation

Role Required

Department Required
```

---

## Validation Flow

```text
User Input
      ↓
validateForm()
      ↓
Errors Object
      ↓
Display Messages
      ↓
Submit if Valid
```

Example:

```jsx
const validateForm = () => {
  const errors = {};

  return errors;
};
```

---

## Best Practices

- Validate both required and format rules.
- Display clear error messages.
- Keep validation logic separate from UI.
- Prevent submission when validation fails.
- Use meaningful feedback messages.

---

## Summary

- Form Validation prevents invalid input.
- Required validation ensures fields are not empty.
- Length validation checks input size.
- Regex helps validate patterns.
- Error messages improve usability.
- Validation improves data quality and user experience.