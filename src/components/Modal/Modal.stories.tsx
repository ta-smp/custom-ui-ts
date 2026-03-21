import { useState } from "react"
import { Modal, ModalHeader, ModalBody, ModalFooter } from "./"
import Button from "../Button/Button"

export default {
  title: "Components/Modal"
}

export const Default = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Open Modal
      </Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <ModalHeader>Delete Item</ModalHeader>

        <ModalBody>
          Are you sure you want to delete this item?
        </ModalBody>

        <ModalFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>

          <Button variant="danger">
            Delete
          </Button>
        </ModalFooter>
      </Modal>
    </>
  )
}