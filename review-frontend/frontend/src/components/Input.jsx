export default function Input({
  label,
  error,
  dark = false,     // ⬅️ extract custom prop
  className = "",
  ...rest           // ⬅️ only valid input props go here
}) {
  return (
    <label className="block space-y-1">
      {label && (
        <span className="text-sm font-medium text-gray-700">
          {label}
        </span>
      )}

      <input
        {...rest}   // ❌ dark is NOT passed to DOM
        className={`
          mt-1 block w-full rounded-md border
          ${dark
            ? "bg-[#020617] border-white/10 text-white placeholder-gray-400"
            : "bg-white border-gray-300 text-black"}
          focus:border-brand-500 focus:ring-brand-500
          ${className}
        `}
      />

      {error && (
        <p className="text-xs text-red-600">
          {error}
        </p>
      )}
    </label>
  );
}
