import { useState } from 'react'
import type { Photo as PhotoData } from '../config/store'
import { photoSrc, photoSrcSet } from '../lib/photo'

interface Props {
  photo: PhotoData
  sizes: string
  /** Clases del marco: proporción, tamaño, posición. */
  className?: string
  imgClassName?: string
  priority?: boolean
  tag?: boolean
  tagClassName?: string
}

export function Photo({
  photo,
  sizes,
  className = '',
  imgClassName = '',
  priority = false,
  tag = true,
  tagClassName = 'bottom-0 left-0',
}: Props) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-lino ${className}`}>
      {failed ? (
        <p className="absolute inset-0 grid place-items-center p-4 text-center text-sm">
          Foto no disponible por ahora
        </p>
      ) : (
        <img
          src={photoSrc(photo.url, 960)}
          srcSet={photoSrcSet(photo.url)}
          sizes={sizes}
          alt={photo.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
          style={{ objectPosition: photo.focus }}
          className={`foto absolute inset-0 size-full object-cover ${imgClassName}`}
        />
      )}
      {tag && photo.reference && !failed && <ReferenceTag className={tagClassName} />}
    </div>
  )
}

export const ReferenceTag = ({ className = '' }: { className?: string }) => (
  <span
    className={`pointer-events-none absolute bg-crema/85 px-2 py-0.5 text-[0.6875rem] leading-4 text-espresso ${className}`}
  >
    Foto de referencia
  </span>
)
