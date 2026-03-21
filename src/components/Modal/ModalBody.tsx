type ModalBodyProps = {
  children: React.ReactNode
}

export default function ModalBody({ children }: ModalBodyProps) {
  return (
    <div className="text-sm text-gray-700">
      {children}
    </div>
  )
}