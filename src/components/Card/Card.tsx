import { cn } from "../../lib/utils"

type CardProps = {
  children: React.ReactNode
  className?: string
}

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white border border-gray-200 rounded-xl shadow-sm p-4",
        className
      )}
    >
      {children}
    </div>
  )
}