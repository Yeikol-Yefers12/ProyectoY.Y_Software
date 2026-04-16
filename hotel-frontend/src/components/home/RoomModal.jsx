'use client'
export function RoomModal({ roomModalType, setRoomModalType, roomModalItems, setRoomForm }) {
  if (!roomModalType) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020b18]/80 px-4 py-8 backdrop-blur-md">
      <div className="max-h-[88vh] w-full max-w-5xl overflow-hidden rounded-[2.5rem] border border-cyan-500/30 bg-[linear-gradient(180deg,_#0a2245_0%,_#061a35_100%)] shadow-[0_32px_80px_rgba(2,15,30,0.9)] relative">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-cyan-600/10 blur-[100px] pointer-events-none"></div>
        <div className="relative flex items-center justify-between gap-4 border-b border-cyan-900/50 px-6 py-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-300 font-bold">Habitaciones disponibles</p>
            <h3 className="mt-2 text-3xl font-bold text-white drop-shadow-sm">{roomModalType}</h3>
          </div>
          <button
            type="button"
            onClick={() => setRoomModalType('')}
            className="rounded-full border border-cyan-500/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-300 transition hover:bg-cyan-500/10 hover:text-cyan-100"
          >
            Cerrar
          </button>
        </div>

        <div className="relative max-h-[72vh] overflow-y-auto px-6 py-6 scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-cyan-500/50 hover:scrollbar-thumb-cyan-400">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {roomModalItems.map((roomUnit) => {
              const Icon = roomUnit.icon
              const selectable = roomUnit.status === 'Disponible'

              // Estética Oceanic Premium dinámica
              const bgColors = selectable 
                ? 'bg-[linear-gradient(145deg,_rgba(6,182,212,0.15)_0%,_rgba(2,132,199,0.05)_100%)] border-cyan-400/40 hover:border-cyan-300/80 shadow-[0_10px_25px_rgba(6,182,212,0.1)]' 
                : 'bg-[#020b18]/60 border-white/5 opacity-80 backdrop-blur-xl'
                
              const iconBg = selectable ? 'bg-cyan-950/60 shadow-[0_0_15px_rgba(6,182,212,0.4)] text-cyan-400' : 'bg-white/5 text-slate-400 shadow-none'
              const pillColors = selectable ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30 shadow-[0_0_10px_rgba(34,211,238,0.2)]' : 'bg-black/40 text-slate-400 border-white/10'

              return (
                <article key={roomUnit.id} className={`rounded-[1.7rem] border p-5 backdrop-blur-md transition hover:scale-[1.02] ${bgColors}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className={`rounded-2xl p-4 ${iconBg}`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className={`rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] backdrop-blur-sm ${pillColors}`}>
                      {roomUnit.status}
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div>
                      <h4 className={`text-2xl font-bold drop-shadow-sm ${selectable ? 'text-white' : 'text-slate-300'}`}>{roomUnit.id}</h4>
                      <p className="mt-1 text-sm font-medium text-cyan-100/60">{roomUnit.floor}</p>
                    </div>
                    <div className="grid gap-2 text-sm text-cyan-100/80 font-medium">
                      <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 shadow-inner">{roomUnit.capacity}</div>
                      <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 shadow-inner">{roomUnit.view}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!selectable) return
                      setRoomForm((current) => ({ ...current, habitacion: roomModalType }))
                      setRoomModalType('')
                    }}
                    disabled={!selectable}
                    className={`mt-5 flex w-full justify-center items-center rounded-full px-4 py-3 text-sm font-bold transition shadow-lg ${
                      selectable
                        ? 'bg-cyan-500 text-white hover:scale-105 hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                        : 'cursor-not-allowed bg-black/40 text-slate-500 border border-white/5 shadow-none'
                    }`}
                  >
                    {selectable ? 'Seleccionar esta habitación' : 'No disponible'}
                  </button>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
