'use client'
import { useRef } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Alert } from '../ui/Alert'
import { Badge } from '../ui/Badge'
import { gastronomyItems } from '../../data/homeData'

export function GastronomySection({ hasActiveStay, error, message, onReserve }) {
  const scrollRef = useRef(null)

  function handleScroll(direction) {
    const node = scrollRef.current
    if (!node) return
    node.scrollBy({ top: direction * 220, behavior: 'smooth' })
  }

  return (
    <section className="flex flex-col overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,_#0a1a3a_0%,_#020b18_100%)] border border-cyan-500/10 p-6 shadow-[0_22px_70px_rgba(2,11,24,0.6)] h-full min-h-[570px] backdrop-blur-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.45em] text-cyan-300 font-bold">Experiencia</p>
          <h2 className="text-3xl font-semibold text-white drop-shadow-sm">Zona gastronomica</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-cyan-100/70">
            Sabores costeros, presentacion cuidada y horarios visibles para que el usuario entienda la oferta del hotel.
          </p>
        </div>
        <div className="hidden shrink-0 flex-col gap-3 md:flex">
          <button type="button" onClick={() => handleScroll(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-500/30 bg-white/5 text-cyan-300 transition hover:bg-cyan-500/20 hover:text-cyan-100"
            aria-label="Subir gastronomia">
            <ChevronUp className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => handleScroll(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-500/30 bg-white/5 text-cyan-300 transition hover:bg-cyan-500/20 hover:text-cyan-100"
            aria-label="Bajar gastronomia">
            <ChevronDown className="h-5 w-5" />
          </button>
        </div>
      </div>

      {error ? <Alert tone="error">{error}</Alert> : null}
      {message ? <Alert tone="success">{message}</Alert> : null}

      <div ref={scrollRef} className="mt-6 grid flex-1 content-start gap-4 overflow-y-auto pr-3 pb-8">
        {gastronomyItems.map((item, index) => (
          <article key={item.title}
            className="group relative overflow-hidden rounded-[1.6rem] border border-cyan-800/20 bg-[#031525]/80 shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-cyan-950/20 hover:shadow-[0_12px_30px_rgba(6,182,212,0.15)]">
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#020b18]/60 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
              <button type="button" onClick={() => onReserve(item.title)}
                className="pointer-events-auto rounded-full border border-cyan-400/50 bg-[linear-gradient(135deg,_rgba(6,182,212,0.9)_0%,_rgba(2,132,199,0.9)_100%)] px-8 py-3 text-sm font-bold text-white shadow-[0_5px_20px_rgba(6,182,212,0.4)] transition-transform hover:scale-105 active:scale-95">
                Apartar Plato
              </button>
            </div>
            <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5 p-4">
              <div className="relative aspect-square w-full sm:w-28 shrink-0 overflow-hidden rounded-xl border border-white/5 shadow-inner bg-slate-900">
                <img src={item.image} alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <div className="flex-1 flex flex-col justify-center min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="rounded-full bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-cyan-300">
                    {item.time}
                  </span>
                  <span className="rounded-full bg-emerald-900/40 border border-emerald-800/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-emerald-400">
                    DISPONIBLE
                  </span>
                </div>
                <h3 className="text-xl font-bold leading-tight text-white drop-shadow-sm">{item.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-400 line-clamp-2">{item.description}</p>
                <div className="mt-auto pt-3 border-t border-cyan-900/30 flex items-center justify-between">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-cyan-500/60">
                    {hasActiveStay ? 'HUESPED VERIFICADO' : 'EXCLUSIVO HUESPEDES'}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
