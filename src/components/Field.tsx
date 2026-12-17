import { useId, type ComponentProps } from 'react'

interface Shared {
  label: string
  error?: string
  hint?: string
  optional?: boolean
}

const control =
  'w-full rounded-none border-0 border-b border-espresso/55 bg-transparent py-2.5 text-base transition-colors duration-300 hover:border-espresso focus:border-espresso focus:outline-none focus:shadow-[0_1px_0_0_var(--color-espresso)] aria-invalid:border-error'

function useField({ label, error, hint, optional }: Shared) {
  const id = useId()
  const noteId = `${id}-nota`
  const note = error ?? hint
  return {
    attributes: {
      id,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': note ? noteId : undefined,
      className: control,
    },
    head: (
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-espresso/75"> (opcional)</span>}
      </label>
    ),
    foot: note ? (
      <p id={noteId} className={`mt-1.5 text-sm ${error ? 'text-error' : 'text-espresso/75'}`}>
        {note}
      </p>
    ) : null,
  }
}

export function TextField({ label, error, hint, optional, ...props }: Shared & ComponentProps<'input'>) {
  const { attributes, head, foot } = useField({ label, error, hint, optional })
  return (
    <div className="min-w-0">
      {head}
      <input {...attributes} {...props} />
      {foot}
    </div>
  )
}

export function TextArea({ label, error, hint, optional, ...props }: Shared & ComponentProps<'textarea'>) {
  const { attributes, head, foot } = useField({ label, error, hint, optional })
  return (
    <div className="min-w-0">
      {head}
      <textarea rows={3} {...attributes} {...props} />
      {foot}
    </div>
  )
}
