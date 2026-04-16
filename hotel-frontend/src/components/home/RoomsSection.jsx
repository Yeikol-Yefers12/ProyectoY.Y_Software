'use client'
import { Badge } from '../ui/Badge'
import { roomDetailMap } from '../../data/homeData'

export function RoomsSection({ items, onOpenModal, onSelectRoom }) {
  return (
    <section className="rounded-[2.5rem] bg-[#0a1a3a]/50 border border-white/10 p-6 shadow-[0_32px_80px_rgba(2,15,30,0.5)] backdrop-blur-xl">
        <p className="mb-2 text-xs uppercase tracking-[0.45em] text-cyan-300">Habitaciones</p>
        <h2 className="text-4xl font-semibold text-white">Habitaciones para cada tipo de huesped</h2>
        <p className="mt-3 max-w-3xl text-lg text-slate-300">
          Las mismas referencias del sitio anterior, ahora con una presentacion mas cuidada, visual y enfocada en decision rapida.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {items.map((room) => {
            const physicalRooms = roomDetailMap[room.title] || []
            const availableCount = physicalRooms.filter(r => r.status === 'Disponible').length
            const isSoldOut = availableCount === 0
            const dynamicAvailability = isSoldOut
              ? 'Agotado por el momento'
              : `${availableCount} habitaciones disponibles`

            return (
            <article key={room.id} className="group overflow-hidden rounded-[1.9rem] border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(14,165,233,0.15)] hover:bg-white/10">
              <div className="relative overflow-hidden">
                <img src={room.image} alt={room.title}
                  className="h-60 w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                  <span className="rounded-full bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-800">
                    {room.capacity}
                  </span>
                  {isSoldOut ? (
                    <span className="rounded-full bg-red-500/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">Agotado</span>
                  ) : (
                    <span className="rounded-full bg-emerald-400/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-950">Disponible</span>
                  )}
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/35 to-transparent" />
              </div>

              <div className="space-y-4 p-5">
                <div className="flex flex-wrap gap-2">
                  {room.perks.map((perk) => (
                    <Badge key={perk}>{perk}</Badge>
                  ))}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-white">{room.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{room.description}</p>
                </div>
                <div className={`rounded-[1.2rem] border px-4 py-3 text-sm font-bold ${
                  isSoldOut
                    ? 'border-red-500/30 bg-red-950/40 text-red-200'
                    : 'border-cyan-800/30 bg-cyan-950/40 text-cyan-200'
                }`}>
                  {dynamicAvailability}
                </div>
                <div className="flex items-center justify-between gap-3">
                  <strong className="text-xl text-cyan-400">{room.priceLabel}</strong>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => onOpenModal(room.title)}
                      className="rounded-full bg-white/10 px-4 py-3 text-sm font-medium text-cyan-100 transition hover:bg-white/20 hover:text-white">
                      Ver habitaciones
                    </button>
                    <button type="button" onClick={() => onSelectRoom(room.title)} disabled={isSoldOut}
                      className={`rounded-full px-4 py-3 text-sm font-medium transition ${
                        isSoldOut ? 'bg-slate-700 text-slate-400 cursor-not-allowed' : 'bg-cyan-600 text-white hover:bg-cyan-500'
                      }`}>
                      Reservar
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )})}
        </div>
    </section>
  )
}
