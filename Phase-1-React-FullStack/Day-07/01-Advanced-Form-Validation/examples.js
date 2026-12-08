// Required Validation

const validateName = (
  name
) => {
  if (!name.trim()) {
    return "Name is required";
  }

  return "";
};

// Length Validation

const validateLength = (
  name
) => {
  if (
    name.length < 3
  ) {
    return "Minimum 3 characters required";
  }

  return "";
};

// Regex Validation

const validateNamePattern =
  (name) => {
    const regex =
      /^[A-Za-z ]+$/;

    return regex.test(
      name
    );
  };

// Email Validation

const validateEmail = (
  email
) => {
  const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(
    email
  );
};

// Form Validation

const validateForm = ({
  name,
  email,
  role,
  department,
}) => {
  const errors = {};

  if (!name.trim()) {
    errors.name =
      "Name is required";
  }

  if (
    !validateEmail(
      email
    )
  ) {
    errors.email =
      "Invalid email";
  }

  if (!role.trim()) {
    errors.role =
      "Role is required";
  }

  if (
    !department.trim()
  ) {
    errors.department =
      "Department is required";
  }

  return errors;
};