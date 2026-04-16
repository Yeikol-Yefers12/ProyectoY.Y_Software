'use client'
import { useState } from 'react'
import { LayoutDashboard, BedDouble, Sailboat, Users, LogOut } from 'lucide-react'
import { RoomsManager } from '../components/admin/RoomsManager'

function AdminPage() {
  const [activeTab, setActiveTab] = useState('habitaciones')

  function handleLogout() {
    // Basic logout simulation for now
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0f437c] via-[#041a38] to-[#020b18] px-4 py-8 text-white md:px-6">
      <main className="mx-auto max-w-7xl">
        <section className="relative overflow-hidden rounded-[2.5rem] border border-cyan-400/30 bg-white/5 p-2 shadow-[0_32px_80px_rgba(2,15,30,0.9)] backdrop-blur-3xl">
          <div className="grid h-[82vh] min-h-[600px] gap-6 p-4 lg:grid-cols-[280px_1fr]">
            {/* Sidebar Administrativo */}
            <aside className="rounded-[2.2rem] bg-[linear-gradient(135deg,_#0284c7_0%,_#034a79_100%)] p-6 text-white border border-sky-400/30 shadow-[inset_0_4px_20px_rgba(255,255,255,0.15)] relative overflow-hidden flex flex-col">
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"></div>
              
              <div className="relative mb-10 border-b border-white/20 pb-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-white/20 p-2 shadow-inner">
                    <LayoutDashboard className="h-6 w-6 text-cyan-100" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">Panel Admin</h1>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-200 font-bold">Gestión de Hotel</p>
                  </div>
                </div>
              </div>

              <nav className="relative flex-1 space-y-3">
                <button
                  onClick={() => setActiveTab('habitaciones')}
                  className={`flex w-full items-center gap-3 rounded-full px-5 py-3 transition shadow-sm ${
                    activeTab === 'habitaciones'
                      ? 'bg-white text-[#034a79] font-bold shadow-lg scale-105'
                      : 'bg-white/10 text-cyan-50 font-medium hover:bg-white/20'
                  }`}
                >
                  <BedDouble className="h-5 w-5" />
                  Habitaciones
                </button>
                <button
                  onClick={() => setActiveTab('tours')}
                  className={`flex w-full items-center gap-3 rounded-full px-5 py-3 transition shadow-sm ${
                    activeTab === 'tours'
                      ? 'bg-white text-[#034a79] font-bold shadow-lg scale-105'
                      : 'bg-white/10 text-cyan-50 font-medium hover:bg-white/20'
                  }`}
                >
                  <Sailboat className="h-5 w-5" />
                  Tours y Viajes
                </button>
                <button
                  onClick={() => setActiveTab('usuarios')}
                  className={`flex w-full items-center gap-3 rounded-full px-5 py-3 transition shadow-sm ${
                    activeTab === 'usuarios'
                      ? 'bg-white text-[#034a79] font-bold shadow-lg scale-105'
                      : 'bg-white/10 text-cyan-50 font-medium hover:bg-white/20'
                  }`}
                >
                  <Users className="h-5 w-5" />
                  Usuarios
                </button>
              </nav>

              <div className="relative border-t border-white/20 pt-6 mt-6">
                <button
                   onClick={handleLogout}
                   className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-red-300/40 bg-red-500/20 px-5 py-3 text-sm font-bold text-red-100 shadow-lg backdrop-blur-md transition hover:bg-red-500/40"
                 >
                   <LogOut className="h-4 w-4" />
                   Cerrar Sesión
                 </button>
              </div>
            </aside>

            {/* Content Area */}
            <section className="flex flex-col relative overflow-hidden rounded-[2.2rem] border border-cyan-500/30 bg-[linear-gradient(180deg,_#0a2245_0%,_#061a35_100%)] p-8 shadow-2xl">
              <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-cyan-600/10 blur-[100px] pointer-events-none"></div>
              
              {activeTab === 'habitaciones' && <RoomsManager />}
              
              {activeTab === 'tours' && (
                <div className="flex h-full items-center justify-center text-cyan-200/50">
                  <p>Módulo de Tours en construcción...</p>
                </div>
              )}

              {activeTab === 'usuarios' && (
                <div className="flex h-full items-center justify-center text-cyan-200/50">
                  <p>Módulo de Usuarios en construcción...</p>
                </div>
              )}
              
            </section>
          </div>
        </section>
      </main>
    </div>
  )
}

export default AdminPage
