'use client'
export function Field({ label, value, onChange, type = 'text', readOnly = false, dark = false, icon: Icon = null }) {
  return (
    <label className="grid gap-2 text-sm">
      <span className={dark ? 'text-cyan-100 font-medium' : 'text-slate-700'}>{label}</span>
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-cyan-400">
            <Icon className="h-4 w-4" />
          </div>
        )}
        <input 
          type={type} 
          value={value} 
          readOnly={readOnly} 
          onChange={(event) => onChange(event.target.value)} 
          className={`w-full rounded-2xl border py-2.5 outline-none transition ${Icon ? 'pl-10 pr-4' : 'px-4'} ${dark ? 'border-cyan-500/30 bg-[#061836] text-white placeholder:text-cyan-200/40 focus:border-cyan-400 focus:bg-[#082046]' : 'border-slate-200 bg-white text-slate-900 focus:border-cyan-500'}`} 
        />
      </div>
    </label>
  )
}

export function SelectField({ label, value, onChange, options, dark = false }) {
  return (
    <label className="grid gap-2 text-sm">
      <span className={dark ? 'text-slate-200' : 'text-slate-700'}>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className={`rounded-[1rem] border px-4 py-2.5 outline-none transition ${dark ? 'border-white/15 bg-white/5 text-white focus:border-cyan-500' : 'border-slate-200 bg-white text-slate-900 focus:border-cyan-500'}`}>
        <option value="">Selecciona una opcion</option>
        {options.map((option) => (
          <option key={option} value={option}>{option === '50' ? 'Pagar 50%' : option === '100' ? 'Pagar 100%' : option}</option>
        ))}
      </select>
    </label>
  )
}

export function TextAreaField({ label, value, onChange, dark = false }) {
  return (
    <label className="grid gap-2 text-sm">
      <span className={dark ? 'text-slate-200' : 'text-slate-700'}>{label}</span>
      <textarea rows="4" value={value} onChange={(event) => onChange(event.target.value)} className={`rounded-[1rem] border px-4 py-2.5 outline-none transition ${dark ? 'border-white/15 bg-white/5 text-white placeholder:text-slate-400 focus:border-cyan-500' : 'border-slate-200 bg-white text-slate-900 focus:border-cyan-500'}`} />
    </label>
  )
}
