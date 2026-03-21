type ModalHeaderProps = {
  children: React.ReactNode
}

export default function ModalHeader({ children }: ModalHeaderProps) {
  return (
    <div className="text-lg font-semibold mb-3">
      {children}
    </div>
  )
}