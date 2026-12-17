import { useRef, useState, type FormEvent } from 'react'
import { compact, type Errors } from './validation'

/** Estado mínimo de formulario: valida al enviar y limpia cada error al corregirlo. */
export function useForm<T extends object>(initial: T, validate: (values: T) => Errors<T>) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<Errors<T>>({})
  const form = useRef<HTMLFormElement>(null)

  const set = <K extends keyof T>(key: K, value: T[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const submit = (onValid: (values: T) => void) => (event: FormEvent) => {
    event.preventDefault()
    const found = compact(validate(values))
    setErrors(found)
    if (Object.keys(found).length === 0) {
      onValid(values)
      return
    }
    requestAnimationFrame(() =>
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
    )
  }

  return { values, errors, set, submit, form }
}
