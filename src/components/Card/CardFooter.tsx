type CardFooterProps = {
  children: React.ReactNode
}

export default function CardFooter({ children }: CardFooterProps) {
  return (
    <div className="mt-4 flex items-center justify-end">
      {children}
    </div>
  )
}