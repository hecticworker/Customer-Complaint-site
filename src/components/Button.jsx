export default function Button({
  children,
  type = "button",
  onClick,
  className = "",
  variant = "primary",
  disabled = false,
  iconOnly = false,
}) {
  const variants = {
    primary: "bg-cyan-500 hover:bg-cyan-600 text-white",
    secondary: "bg-gray-700 hover:bg-gray-800 text-white",
    danger: "bg-red-500 hover:bg-red-600 text-white",
    success: "bg-green-500 hover:bg-green-600 text-white",
    outline:
      "border border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={` mt-3 w-full rounded-lg py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-50
        ${iconOnly ? "h-10 w-10 flex items-center justify-center" : "px-4 py-2 w-full"}
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}