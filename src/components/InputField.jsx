function InputField({
  id,
  label,
  type = "text",
  placeholder,
  register,
  value,
  defaultValue,
  onChange,
  name,
  error,
  options = [],
  rows = 5,
  className = "",
  disabled = false,
  readOnly = false,
  required = false,
  autoComplete,
  accept,
}) {
  const fieldLabel =
    label ||
    id
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (c) => c.toUpperCase());

  const commonClass = `
w-full rounded-lg border px-4 py-3 outline-none text-white
${error
      ? "border-red-500"
      : "border-gray-700 focus:border-cyan-400"
    }
${className}
`;
  const inputProps = register
    ? register(id)
    : {
      name: name || id,
      value,
      defaultValue,
      onChange,
    };
  return (
    <div className="mb-5">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-white"
      >
        {fieldLabel}
        {required && (
          <span className="text-red-500 ml-1">*</span>
        )}
      </label>

      {type === "textarea" ? (
        <textarea
          id={id}
          rows={rows}
          placeholder={placeholder}
          {...inputProps}
          className={commonClass}
        />
      ) : type === "select" ? (
        <select
          id={id}
          {...inputProps}
          className={`${commonClass} bg-[#0f1021] text-white`}
        >
          <option value="">Select {label}</option>

          {options.map((option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          ))}
        </select>
      ) : type === "file" ? (
        <input
          id={id}
          type="file"
          onChange={onChange}
          className="w-full rounded-lg  border border-gray-700 p-3 text-white
          file:mr-4 file:rounded-md file:border-0
          file:bg-cyan-500 file:px-4 file:py-2
          file:text-white hover:file:bg-cyan-600"
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          autoComplete={autoComplete}
          {...inputProps}
          className={commonClass}
        />
      )}

      {error && (
        <p className="mt-1 text-xs text-red-500">
          {error?.message || error}
        </p>
      )}
    </div>
  );
}

export default InputField;