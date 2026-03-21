type CardHeaderProps = {
  children: React.ReactNode
}

export default function CardHeader({ children }: CardHeaderProps) {
  return (
    <div className="mb-3 font-semibold text-lg">
      {children}
    </div>
  )
}