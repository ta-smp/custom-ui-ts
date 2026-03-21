import { Form, FormField } from "../components/Form"
import { z } from "zod"

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be 8 characters")
})

export default function LoginForm() {

  const handleSubmit = (data: any) => {
    console.log(data)
  }

  return (
    <Form
      schema={schema}
      onSubmit={handleSubmit}
      defaultValues={{
        email: "",
        password: ""
      }}
    >
      <FormField
        name="email"
        label="Email"
        placeholder="Enter your email"
      />

      <FormField
        name="password"
        type="password"
        label="Password"
      />

      <button type="submit">
        Login
      </button>

    </Form>
  )
}