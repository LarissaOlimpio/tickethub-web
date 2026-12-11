import type { InputHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "name" | "type"
> {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  helperText?: string;
  type?: "text" | "email" | "number" | "datetime-local";
}

export function TextField({
  id,
  label,
  registration,
  error,
  helperText,
  type = "text",
  ...inputProps
}: TextFieldProps) {
  const describedBy =
    [helperText ? `${id}-helper` : null, error ? `${id}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-slate-800"
      >
        {label}
      </label>
      <input
        {...registration}
        {...inputProps}
        id={id}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-200 aria-[invalid=true]:border-red-600"
      />
      {helperText && (
        <p id={`${id}-helper`} className="text-sm text-slate-500">
          {helperText}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
