'use client'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Badge } from '../ui/Badge'

export function ToursSection({ visibleTours, selectedTourTitle, onMoveTours, onSelectTour }) {
  return (
    <section className="overflow-hidden rounded-[2.5rem] bg-[#0a1a3a]/50 border border-white/10 p-6 text-white shadow-[0_32px_80px_rgba(2,15,30,0.5)] backdrop-blur-xl">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.45em] text-cyan-200">Salidas maritimas</p>
          <h2 className="text-3xl font-semibold">Tours y transporte</h2>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => onMoveTours(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Tour anterior">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => onMoveTours(1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Tour siguiente">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleTours.map((tour) => (
          <button key={tour.id} type="button" onClick={() => onSelectTour(tour.title)}
            className="group overflow-hidden rounded-[1.9rem] border border-white/10 bg-white/5 text-left text-white backdrop-blur-md shadow-xl transition duration-500 hover:-translate-y-1 hover:bg-white/10 hover:shadow-[0_24px_55px_rgba(14,165,233,0.15)] ring-1 ring-white/5">
            <div className="relative overflow-hidden">
              <img src={tour.image} alt={tour.title}
                className="h-56 w-full object-cover transition duration-700 group-hover:scale-108" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                <span className="rounded-full bg-slate-950/65 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  {tour.route}
                </span>
                <span className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${
                  tour.status === 'Activo' ? 'bg-emerald-400/90 text-emerald-950' : 'bg-rose-300/95 text-rose-950'
                }`}>
                  {tour.status}
                </span>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/45 to-transparent" />
            </div>
            <div className="space-y-4 p-5">
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-sky-950/50 text-cyan-300 border-white/10">Lancha turistica</Badge>
                <Badge tone={tour.seats > 0 && tour.status === 'Activo' ? 'green' : 'rose'}>
                  {tour.seats > 0 && tour.status === 'Activo' ? `${tour.seats} cupos` : 'Sin cupos'}
                </Badge>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{tour.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">Programacion de salida maritima para huespedes y visitantes.</p>
              </div>
              <div className="grid grid-cols-2 gap-3 rounded-[1.2rem] border border-cyan-800/30 bg-cyan-950/40 p-3 text-sm">
                <div>
                  <span className="block text-slate-400">Salida</span>
                  <strong className="text-cyan-100">{tour.departure}</strong>
                </div>
                <div>
                  <span className="block text-slate-400">Regreso</span>
                  <strong className="text-cyan-100">{tour.returnTime}</strong>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-400">Disponibilidad actual</span>
                <span className="rounded-full bg-cyan-600/20 px-3 py-2 text-sm font-medium text-cyan-200 border border-cyan-500/30 group-hover:bg-cyan-500 group-hover:text-white transition">
                  {selectedTourTitle === tour.title ? 'Tour elegido' : 'Seleccionar tour'}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
