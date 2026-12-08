// Reusable Button Component

function Button({
  children,
  className = "",
  ...props
}) {
  return (
    <button
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

// Usage Examples

function ButtonExamples() {
  return (
    <div>
      <Button>
        Save
      </Button>

      <Button>
        Update
      </Button>

      <Button>
        Delete
      </Button>
    </div>
  );
}

// Reusable Input Component

function Input({
  type = "text",
  placeholder,
  value,
  onChange,
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}

// Usage Example

function SearchBar() {
  const searchTerm =
    "";

  return (
    <Input
      placeholder="Search Employee..."
      value={searchTerm}
      onChange={() => {}}
    />
  );
}

export {
  Button,
  Input,
};