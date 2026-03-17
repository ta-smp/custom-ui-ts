import { cn } from "../../lib/utils"

type ButtonProps = {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "danger"
}

export default function Button({
  children,
  variant = "primary"
}: ButtonProps) {
  return (
    <button
      className={cn(
        "px-4 py-2 rounded-xl font-medium transition",
        {
          "bg-primary text-white hover:opacity-90": variant === "primary",
          "bg-secondary text-white": variant === "secondary",
          "bg-danger text-white": variant === "danger"
        }
      )}
    >
      {children}
    </button>
  )
}