function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
  as = "input",
  options = [],
}) {
  const Component = as;

  return (
    <label className="form-field">
      <span>{label}</span>
      <Component
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type={type}
      >
        {as === "select"
          ? options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))
          : null}
      </Component>
      {error ? <small>{error}</small> : null}
    </label>
  );
}

export default FormField;
