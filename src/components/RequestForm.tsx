import { AnimatePresence, m } from 'framer-motion'
import { useId, type ComponentProps, type ReactNode } from 'react'
import { store, type Photo as PhotoData } from '../config/store'
import { seda } from '../lib/motion'
import type { Errors } from '../lib/validation'
import { Button, linkClass } from './Button'
import { TextField } from './Field'
import { Photo } from './Photo'

/** Formulario que termina en WhatsApp: foto a un lado y campos al otro. */
export function RequestForm({ photo, children, ...props }: ComponentProps<'form'> & { photo: PhotoData }) {
  return (
    <form noValidate className="grid gap-10 lg:grid-cols-12 lg:gap-8" {...props}>
      <div className="lg:col-span-5">
        <div className="relative aspect-[7/5] overflow-hidden sm:aspect-video lg:sticky lg:top-24 lg:aspect-auto lg:h-[min(48rem,calc(100svh-8rem))]">
          <AnimatePresence initial={false}>
            <m.div
              key={photo.url}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: seda }}
            >
              <Photo photo={photo} sizes="(min-width: 64rem) 40vw, 100vw" className="size-full" />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="grid min-w-0 content-start gap-10 lg:col-span-6 lg:col-start-7">{children}</div>
    </form>
  )
}

interface QuestionProps {
  title: string
  note?: string
  error?: string
  children: ReactNode
}

export function Question({ title, note, error, children }: QuestionProps) {
  const errorId = useId()
  return (
    <fieldset className="min-w-0" aria-describedby={error ? errorId : undefined}>
      <legend className="font-serif text-[1.75rem] leading-tight tracking-tight">{title}</legend>
      {note && <p className="mt-1 text-sm text-espresso/80">{note}</p>}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-sm text-error">
          {error}
        </p>
      )}
      <div className="mt-4">{children}</div>
    </fieldset>
  )
}

interface Contact {
  name: string
  phone: string
}

interface ContactProps {
  values: Contact
  errors: Errors<Contact>
  onChange: (key: keyof Contact, value: string) => void
}

export const ContactFields = ({ values, errors, onChange }: ContactProps) => (
  <>
    <TextField
      label="Nombre"
      name="nombre"
      autoComplete="name"
      value={values.name}
      error={errors.name}
      onChange={(e) => onChange('name', e.target.value)}
    />
    <TextField
      label="WhatsApp"
      name="whatsapp"
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      value={values.phone}
      error={errors.phone}
      hint="10 dígitos"
      onChange={(e) => onChange('phone', e.target.value)}
    />
  </>
)

/** Botón de envío y, después, el enlace por si WhatsApp no se abrió. */
export const SendRow = ({ label, sentUrl }: { label: string; sentUrl: string | null }) => (
  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
    <Button type="submit" className="shrink-0">
      {label}
    </Button>
    <p role="status" className="text-sm leading-relaxed text-espresso/80">
      {sentUrl ? (
        <>
          Tu mensaje está listo en WhatsApp, solo falta enviarlo.{' '}
          <a href={sentUrl} target="_blank" rel="noreferrer" className={linkClass}>
            Abrirlo de nuevo
          </a>
        </>
      ) : (
        `Abriremos WhatsApp con tu solicitud ya escrita. ${store.name} te responde por ahí.`
      )}
    </p>
  </div>
)
