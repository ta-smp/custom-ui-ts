import type { InputProps } from "./Input.types"
import { cn } from "../../lib/utils"
import { useId } from "react"

export default function Input({
  label,
  error,
  helperText,
  className,
  id,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <div className="flex flex-col gap-1 w-full">
      
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        className={cn(
          "px-3 py-2 rounded-xl border outline-none transition",
          "focus:ring-2 focus:ring-primary",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error
            ? "border-red-500 focus:ring-red-500"
            : "border-gray-300",
          className
        )}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
        }
        {...props}
      />

      {error ? (
        <span
          id={`${inputId}-error`}
          className="text-sm text-red-500"
        >
          {error}
        </span>
      ) : helperText ? (
        <span
          id={`${inputId}-helper`}
          className="text-sm text-gray-500"
        >
          {helperText}
        </span>
      ) : null}

    </div>
  )
}