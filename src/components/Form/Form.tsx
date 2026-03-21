import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

type FormProps = {
  schema?: any
  defaultValues?: any
  onSubmit: (data: any) => void
  children: React.ReactNode
}

export default function Form({
  schema,
  defaultValues,
  onSubmit,
  children
}: FormProps) {

  const methods = useForm({
    resolver: schema ? zodResolver(schema) : undefined,
    defaultValues
  })

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        {children}
      </form>
    </FormProvider>
  )
}