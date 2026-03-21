import Input from "./Input"
import { useState } from "react"

export default {
  title: "Components/Input",
  component: Input
}

export const Default = () => (
  <Input label="Email" placeholder="Enter your email" />
)

export const WithHelper = () => (
  <Input
    label="Password"
    type="password"
    helperText="Must be at least 8 characters"
  />
)

export const WithError = () => (
  <Input
    label="Email"
    error="Invalid email address"
  />
)

export const Controlled = () => {
  const [value, setValue] = useState("")

  return (
    <Input
      label="Controlled Input"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}