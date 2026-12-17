import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Button, ButtonLink } from '../components/Button'
import { Photo, ReferenceTag } from '../components/Photo'
import { photos, store, texts } from '../config/store'
import { seda } from '../lib/motion'

export function Hero({ onDesign }: { onDesign: () => void }) {
  const section = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '16%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '-14%'])

  return (
    <section
      ref={section}
      id="inicio"
      tabIndex={-1}
      className="relative h-svh min-h-[23rem] overflow-hidden bg-espresso text-crema"
    >
      <m.div className="absolute inset-0" style={{ y: photoY }}>
        <m.div
          className="size-full"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: seda }}
        >
          <Photo photo={photos.hero} sizes="100vw" priority tag={false} className="size-full bg-espresso" />
        </m.div>
      </m.div>
      <div className="velo absolute inset-0" />

      <m.div
        style={{ y: textY }}
        className="absolute inset-x-0 bottom-0 mx-auto max-w-[100rem] px-5 pb-12 sm:px-6 lg:px-10 lg:pb-14"
      >
        <h1 className="@container">
          <span className="sr-only">
            {store.name}: {store.tagline}
          </span>
          <span aria-hidden className="-ml-[0.04em] block overflow-hidden whitespace-nowrap text-[min(24cqi,48svh)] leading-[0.8] tracking-[-0.02em]">
            {[...store.name].map((letter, index) => (
              <m.span
                key={index}
                className="inline-block"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.3, ease: seda, delay: 0.15 + index * 0.06 }}
              >
                {letter}
              </m.span>
            ))}
          </span>
        </h1>

        <m.div
          className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: seda, delay: 0.75 }}
        >
          <p aria-hidden className="font-serif text-[clamp(1.75rem,3.4vw,3rem)] leading-none italic">
            {store.tagline}
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#catalogo" variant="light" className="flex-1 whitespace-nowrap sm:flex-none">
              {texts.heroPrimaryButton}
            </ButtonLink>
            <Button
              variant="ghostLight"
              className="flex-1 whitespace-nowrap sm:flex-none"
              aria-haspopup="dialog"
              onClick={onDesign}
            >
              {texts.heroSecondaryButton}
            </Button>
          </div>
        </m.div>
      </m.div>

      {photos.hero.reference && <ReferenceTag className="top-[4.5rem] right-5 sm:right-6 lg:right-10" />}
    </section>
  )
}
