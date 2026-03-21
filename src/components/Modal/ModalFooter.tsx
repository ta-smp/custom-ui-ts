type ModalFooterProps = {
  children: React.ReactNode
}

export default function ModalFooter({ children }: ModalFooterProps) {
  return (
    <div className="mt-4 flex justify-end gap-2">
      {children}
    </div>
  )
}