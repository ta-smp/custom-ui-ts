import type { BadgeProps } from "./Badge.types"
import { cn } from "../../lib/utils"

export default function Badge({
  children,
  variant = "default"
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 rounded-md text-xs font-medium",
        {
          "bg-gray-100 text-gray-800": variant === "default",
          "bg-green-100 text-green-800": variant === "success",
          "bg-yellow-100 text-yellow-800": variant === "warning",
          "bg-red-100 text-red-800": variant === "danger"
        }
      )}
    >
      {children}
    </span>
  )
}