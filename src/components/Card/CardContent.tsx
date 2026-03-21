type CardContentProps = {
  children: React.ReactNode
}

export default function CardContent({ children }: CardContentProps) {
  return (
    <div className="text-sm text-gray-700">
      {children}
    </div>
  )
}