import type { ButtonProps } from "./Button.types"
import { cn } from "../../lib/utils"

export default function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "px-4 py-2 rounded-md font-medium transition-colors",
        {
          "bg-blue-600 text-white hover:bg-blue-700":
            variant === "primary",

          "bg-gray-200 text-gray-900 hover:bg-gray-300":
            variant === "secondary",

          "bg-red-600 text-white hover:bg-red-700":
            variant === "danger"
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}