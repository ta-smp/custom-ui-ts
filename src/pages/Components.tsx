import { useState } from "react"

import Button from "../components/Button/Button"
import Input from "../components/Input/Input"
import Badge from "../components/Badge/Badge"

import {
  Card,
  CardHeader,
  CardContent,
  CardFooter
} from "../components/Card"

import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter
} from "../components/Modal"

export default function Components() {
  const [open, setOpen] = useState(false)

  return (
    <div className="p-10 space-y-10">

      <h1 className="text-3xl font-bold">
        Component Library
      </h1>

      {/* Buttons */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Buttons</h2>

        <div className="flex gap-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </section>

      {/* Inputs */}
      <section className="space-y-4 max-w-md">
        <h2 className="text-xl font-semibold">Inputs</h2>

        <Input label="Email" placeholder="Enter your email" />

        <Input
          label="Password"
          type="password"
          helperText="Must be 8 characters"
        />

        <Input
          label="Error Example"
          error="Invalid value"
        />
      </section>

      {/* Badges */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Badges</h2>

        <div className="flex gap-3">
          <Badge>Default</Badge>
          <Badge variant="success">Active</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="danger">Error</Badge>
        </div>
      </section>

      {/* Card */}
      <section className="space-y-4 max-w-lg">
        <h2 className="text-xl font-semibold">Card</h2>

        <Card>
          <CardHeader>User Profile</CardHeader>

          <CardContent>
            This card component is used for layout containers.
          </CardContent>

          <CardFooter>
            <Button>Save</Button>
          </CardFooter>
        </Card>
      </section>

      {/* Modal */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Modal</h2>

        <Button onClick={() => setOpen(true)}>
          Open Modal
        </Button>

        <Modal open={open} onClose={() => setOpen(false)}>
          <ModalHeader>Confirm Action</ModalHeader>

          <ModalBody>
            Are you sure you want to continue?
          </ModalBody>

          <ModalFooter>
            <Button
              variant="secondary"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button variant="danger">
              Confirm
            </Button>
          </ModalFooter>
        </Modal>
      </section>

    </div>
  )
}