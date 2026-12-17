import { useState } from 'react'
import type { Property } from '../types/property'
import { PropertyImage } from './PropertyImage'

const LABELS = ['Fachada', 'Sala de estar', 'Varanda', 'Área interna']

export function Gallery({ property }: { property: Property }) {
  const [current, setCurrent] = useState(0)
  const total = LABELS.length
  const go = (delta: number) => setCurrent((c) => (c + delta + total) % total)

  return (
    <section className="gallery" aria-roledescription="carrossel" aria-label={`Galeria de fotos: ${property.title}`}>
      <div className="gallery__main">
        <PropertyImage property={property} variant={current} />
        <span className="gallery__caption">
          {LABELS[current]} · {current + 1}/{total}
        </span>
        <button type="button" className="gallery__nav gallery__nav--prev" onClick={() => go(-1)} aria-label="Foto anterior">
          ‹
        </button>
        <button type="button" className="gallery__nav gallery__nav--next" onClick={() => go(1)} aria-label="Próxima foto">
          ›
        </button>
      </div>
      <div className="gallery__thumbs" role="tablist" aria-label="Miniaturas">
        {LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={i === current}
            aria-label={`Ver foto ${i + 1}: ${label}`}
            className={`gallery__thumb${i === current ? ' is-active' : ''}`}
            onClick={() => setCurrent(i)}
          >
            <PropertyImage property={property} variant={i} />
          </button>
        ))}
      </div>
    </section>
  )
}
