'use client'
export function ExtraFeaturesSection() {
  return (
    <section className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3].map((num) => (
        <section
          key={num}
          className={`min-h-[300px] rounded-[2rem] border border-white/35 bg-[linear-gradient(180deg,_rgba(235,248,255,0.96),_rgba(212,236,247,0.92))] p-6 shadow-[0_22px_70px_rgba(4,34,46,0.12)] ${num === 3 ? 'md:col-span-2 xl:col-span-1' : ''}`}
        >
          <div className="h-full rounded-[1.6rem] border border-dashed border-cyan-200/80 bg-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]" />
        </section>
      ))}
    </section>
  )
}
