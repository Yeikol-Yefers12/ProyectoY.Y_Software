'use client'
import { useState } from 'react'
import { Info, BedSingle, BedDouble, Star } from 'lucide-react'
import { roomDetailMap } from '../../data/homeData'

export function RoomsManager() {
  const [selectedType, setSelectedType] = useState('Habitacion Estandar')

  // Icon mapping para pestañas
  const getTabIcon = (type, className) => {
    switch (type) {
      case 'Habitacion Estandar': return <BedSingle className={className} />
      case 'Suite Familiar': return <BedDouble className={className} />
      case 'Habitacion Premium': return <Star className={className} />
      default: return <BedSingle className={className} />
    }
  }

  const filteredRooms = roomDetailMap[selectedType] || []

  return (
    <div className="relative flex flex-col h-full">
      {/* Resumen Superior */}
      <div className="mb-8 border-b border-cyan-500/20 pb-4">
        <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-300 font-bold">Módulo de Reservas</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white drop-shadow-sm">Gestión de Habitaciones</h2>
      </div>

      {/* Navegación por Tipos (Tabs) */}
      <div className="flex gap-4 border-b border-cyan-900/50 pb-6 mb-6 overflow-x-auto">
        {['Habitacion Estandar', 'Suite Familiar', 'Habitacion Premium'].map((type) => {
          const isActive = selectedType === type
          return (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition whitespace-nowrap shadow-sm ${
                isActive
                  ? 'bg-[linear-gradient(135deg,_#06b6d4_0%,_#0284c7_100%)] text-white shadow-[0_4px_15px_rgba(6,182,212,0.4)] scale-105 border-transparent'
                  : 'bg-white/5 text-cyan-100 hover:bg-white/10 border border-cyan-500/30'
              }`}
            >
              {getTabIcon(type, "h-4 w-4")}
              {type}
            </button>
          )
        })}
      </div>

      {/* Header Info */}
      <div className="flex items-center gap-2 mb-6 text-sm text-cyan-100/70 bg-cyan-950/30 px-4 py-3 rounded-xl border border-cyan-900/50">
        <Info className="h-4 w-4 text-cyan-400" />
        <p>Gestionando inventario y disponibilidad en tiempo real para la categoría: <strong className="text-white">{selectedType}</strong>.</p>
      </div>

      {/* Grid de Cuadritos con Scroll Autocalculado */}
      <div className="flex-1 min-h-0 overflow-y-auto pr-2 pb-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRooms.map((roomUnit) => {
            const Icon = roomUnit.icon
            const isAvailable = roomUnit.status === 'Disponible'

            // Estética Oceanic Premium dinámica (Heredada del Modal)
            const bgColors = isAvailable 
              ? 'bg-[linear-gradient(145deg,_rgba(6,182,212,0.15)_0%,_rgba(2,132,199,0.05)_100%)] border-cyan-400/40 hover:border-cyan-300/80 shadow-[0_10px_25px_rgba(6,182,212,0.1)]' 
              : 'bg-[#020b18]/60 border-white/5 opacity-80 backdrop-blur-xl'
              
            const iconBg = isAvailable ? 'bg-cyan-950/60 shadow-[0_0_15px_rgba(6,182,212,0.4)] text-cyan-400' : 'bg-white/5 text-slate-400 shadow-none'
            const pillColors = isAvailable ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30 shadow-[0_0_10px_rgba(34,211,238,0.2)]' : 'bg-black/40 text-slate-400 border-white/10'

            return (
              <article key={roomUnit.id} className={`rounded-[1.4rem] border p-4 backdrop-blur-md transition hover:scale-[1.02] cursor-pointer ${bgColors}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className={`rounded-xl p-3 ${iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`rounded-full border px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.18em] backdrop-blur-sm ${pillColors}`}>
                    {roomUnit.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <div>
                    <h4 className={`text-xl font-bold drop-shadow-sm ${isAvailable ? 'text-white' : 'text-slate-300'}`}>{roomUnit.id}</h4>
                    <p className="mt-0.5 text-xs font-medium text-cyan-100/60">{roomUnit.floor}</p>
                  </div>
                  <div className="grid gap-1.5 text-xs text-cyan-100/80 font-medium">
                    <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 shadow-inner">{roomUnit.capacity}</div>
                    <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 shadow-inner">{roomUnit.view}</div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
