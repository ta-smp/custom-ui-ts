import { useFormContext } from "react-hook-form"
import Input from "../Input"

type FormFieldProps = {
  name: string
  label?: string
  placeholder?: string
  type?: string
}

export default function FormField({
  name,
  label,
  placeholder,
  type = "text"
}: FormFieldProps) {

  const {
    register,
    formState: { errors }
  } = useFormContext()

  const error = errors[name]?.message as string | undefined

  return (
    <Input
      label={label}
      placeholder={placeholder}
      type={type}
      error={error}
      {...register(name)}
    />
  )
}