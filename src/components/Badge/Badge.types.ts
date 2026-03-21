export type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"

export interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
}