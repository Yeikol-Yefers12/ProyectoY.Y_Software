'use client'
export function MetricCard({ icon: Icon, label, value }) {
  return (
    <article className="rounded-[1.3rem] border border-cyan-400/20 bg-[linear-gradient(145deg,_rgba(14,116,144,0.15)_0%,_rgba(2,132,199,0.05)_100%)] p-4 shadow-lg backdrop-blur-md transition hover:scale-[1.02] hover:border-cyan-400/40">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-[linear-gradient(135deg,_#06b6d4_0%,_#0284c7_100%)] p-2 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
          <Icon className="h-5 w-5 text-white" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.24em] text-cyan-100 font-bold">{label}</p>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-white drop-shadow-sm">{value}</p>
    </article>
  )
}

export function InfoCard({ label, value }) {
  return (
    <article className="rounded-[1.2rem] border border-white/10 bg-white/5 px-5 py-4 shadow-lg backdrop-blur-md transition hover:bg-white/10">
      <p className="text-[10px] uppercase tracking-[0.28em] text-cyan-200 font-bold">{label}</p>
      <p className="mt-2 text-base font-bold text-white drop-shadow-sm">{value}</p>
    </article>
  )
}

export function ReservationBlock({ title, icon: Icon, items, emptyText }) {
  return (
    <section className="relative overflow-hidden rounded-[1.5rem] border border-cyan-500/30 bg-[linear-gradient(145deg,_rgba(2,132,199,0.1)_0%,_rgba(15,23,42,0.4)_100%)] p-6 shadow-xl backdrop-blur-xl">
      <div className="relative flex items-center gap-4 border-b border-white/10 pb-4">
        <div className="rounded-full bg-[linear-gradient(135deg,_#0284c7_0%,_#0369a1_100%)] p-3 text-white shadow-[0_0_15px_rgba(2,132,199,0.5)]">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-cyan-200 font-bold">Actividad</p>
          <h3 className="mt-1 text-2xl font-bold text-white drop-shadow-sm">{title}</h3>
        </div>
      </div>

      <div className="relative mt-5 space-y-3">
        {items.length ? (
          items.map((item) => (
            <article key={`${title}-${item.title}-${item.subtitle}`} className="group rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-md transition hover:scale-[1.01] hover:border-cyan-400/60 hover:bg-[rgba(2,132,199,0.15)] shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-bold text-lg text-white group-hover:text-cyan-100 transition-colors">{item.title}</p>
                  <p className="mt-1 text-sm font-medium text-cyan-100/80">{item.subtitle}</p>
                </div>
                <div className="shrink-0 rounded-full bg-[linear-gradient(135deg,_#06b6d4_0%,_#0284c7_100%)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_4px_10px_rgba(6,182,212,0.4)]">
                  {item.meta}
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-[1.1rem] border-2 border-dashed border-cyan-400/20 bg-black/20 px-4 py-8 text-sm font-medium text-cyan-100/60 text-center backdrop-blur-sm">
            {emptyText}
          </div>
        )}
      </div>
    </section>
  )
}
